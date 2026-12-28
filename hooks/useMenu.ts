import { useCallback, useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { createMenu } from "@brickbay/bricks-js-menu";
import type { MenuState } from "@brickbay/bricks-js-menu";

export interface UseMenuOptions {
  id: string;
  items: readonly string[];
  disabled?: readonly string[];
  selected?: string;
  loop?: boolean;
  onSelect?: (id: string) => void;
  onOpenChange?: (open: boolean) => void;
  open?: boolean;
  defaultOpen?: boolean;
}

type MenuItemElement = HTMLElement & { disabled?: boolean };

export interface MenuTriggerProps {
  type: "button";
  id: string;
  className: string;
  "aria-haspopup": "menu";
  "aria-expanded": boolean;
  "aria-controls": string;
  "data-bb-dropdown-trigger": string;
  onClick: () => void;
  onKeyDown: (event: ReactKeyboardEvent<MenuItemElement>) => void;
}

export interface MenuMenuProps {
  id: string;
  role: "menu";
  "aria-labelledby": string;
  "data-bb-dropdown-menu": string;
  hidden: boolean;
  onKeyDown: (event: ReactKeyboardEvent<MenuItemElement>) => void;
}

export interface MenuItemProps {
  type: "button";
  id: string;
  role: "menuitem";
  "data-bb-dropdown-item": string;
  tabIndex: -1;
  disabled: boolean;
  "aria-disabled": true | undefined;
  onClick: () => void;
  onMouseEnter: () => void;
}

export interface UseMenuResult {
  open: boolean;
  active: string | null;
  setOpen: (open: boolean) => void;
  close: () => void;
  toggle: () => void;
  getTriggerProps: () => MenuTriggerProps;
  getMenuProps: () => MenuMenuProps;
  getItemProps: (id: string) => MenuItemProps;
}

export function useMenu(options: UseMenuOptions): UseMenuResult {
  const {
    id,
    items,
    disabled,
    selected,
    loop = true,
    onSelect,
    onOpenChange,
    open: openProp,
    defaultOpen = false,
  } = options;

  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;

  const itemsKey = items.join("\u0000");
  const disabledKey = (disabled ?? []).join("\u0000");
  const initialSelectedRef = useRef<string | undefined>(selected);

  const controller = useMemo(
    () =>
      createMenu({
        items,
        disabled: disabled ?? [],
        selected: initialSelectedRef.current,
        loop,
        onSelect: (itemId: string) => onSelectRef.current?.(itemId),
        onOpenChange: (next: boolean) => onOpenChangeRef.current?.(next),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [itemsKey, disabledKey, loop],
  );

  // Start open for uncontrolled usage with defaultOpen.
  useEffect(() => {
    if (defaultOpen && !controller.isOpen()) controller.open();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controller]);

  const subscribe = useCallback(
    (onStoreChange: () => void) => controller.subscribe(() => onStoreChange()),
    [controller],
  );
  const getIsOpen = useCallback(() => controller.isOpen(), [controller]);
  const getActive = useCallback(() => controller.active(), [controller]);
  const storeOpen = useSyncExternalStore(subscribe, getIsOpen, getIsOpen);
  const storeActive = useSyncExternalStore(subscribe, getActive, getActive);

  // Keep the controller in sync with the controlled `open` prop.
  useEffect(() => {
    if (openProp !== undefined && controller.isOpen() !== openProp) {
      if (openProp) controller.open();
      else controller.close();
    }
  }, [controller, openProp]);

  const isOpen = openProp !== undefined ? openProp : storeOpen;
  const disabledSet = useMemo(() => new Set(disabled ?? []), [disabledKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const getTriggerProps = useCallback(
    (): MenuTriggerProps => ({
      type: "button",
      id: `${id}-trigger`,
      className: "bb-dropdown__trigger",
      "aria-haspopup": "menu",
      "aria-expanded": isOpen,
      "aria-controls": `${id}-menu`,
      "data-bb-dropdown-trigger": "",
      onClick: () => {
        if (isOpen) controller.close();
        else controller.open();
      },
      onKeyDown: (event: ReactKeyboardEvent<MenuItemElement>) => {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          if (!controller.isOpen()) controller.open();
          return;
        }
        if (event.key === "Escape" && controller.isOpen()) {
          event.preventDefault();
          controller.close();
        }
      },
    }),
    [controller, id, isOpen],
  );

  const getMenuProps = useCallback(
    (): MenuMenuProps => ({
      id: `${id}-menu`,
      role: "menu",
      "aria-labelledby": `${id}-trigger`,
      "data-bb-dropdown-menu": "",
      hidden: !isOpen,
      onKeyDown: (event: ReactKeyboardEvent<MenuItemElement>) => {
        const handled = controller.handleKey(event.key);
        if (!handled) return;
        event.preventDefault();
      },
    }),
    [controller, id, isOpen],
  );

  const getItemProps = useCallback(
    (itemId: string): MenuItemProps => {
      const isDisabled = disabledSet.has(itemId);
      return {
        type: "button",
        id: `${id}-item-${itemId}`,
        role: "menuitem",
        "data-bb-dropdown-item": itemId,
        tabIndex: -1,
        disabled: isDisabled,
        "aria-disabled": isDisabled ? true : undefined,
        onClick: () => {
          controller.select(itemId);
        },
        onMouseEnter: () => {
          controller.setActive(itemId);
        },
      };
    },
    [controller, disabledSet, id],
  );

  return {
    open: isOpen,
    active: storeActive,
    setOpen: (next: boolean) => {
      if (next) controller.open();
      else controller.close();
    },
    close: () => controller.close(),
    toggle: () => controller.toggle(),
    getTriggerProps,
    getMenuProps,
    getItemProps,
  };
}
