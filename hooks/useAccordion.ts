import { useCallback, useMemo, useRef, useSyncExternalStore } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { createAccordion } from "@brickbay/bricks-js-accordion";

export interface UseAccordionOptions {
  id: string;
  items: readonly string[];
  disabled?: readonly string[];
  open?: readonly string[];
  defaultOpen?: readonly string[];
  multiple?: boolean;
  collapsible?: boolean;
  onChange?: (open: string[]) => void;
}

type TriggerElement = HTMLElement & { disabled?: boolean };

export interface AccordionRootProps {
  id: string;
  className: string;
  "data-bb-accordion": string;
  "data-bb-multiple": string;
  "data-bb-collapsible": string;
}

export interface AccordionItemProps {
  className: string;
}

export interface AccordionTriggerProps {
  type: "button";
  id: string;
  className: string;
  "aria-expanded": boolean;
  "aria-controls": string;
  "data-bb-accordion-toggle": string;
  disabled: boolean;
  onClick: () => void;
  onKeyDown: (event: ReactKeyboardEvent<TriggerElement>) => void;
}

export interface AccordionPanelProps {
  id: string;
  className: string;
  role: "region";
  "aria-labelledby": string;
  "data-bb-accordion-panel": string;
  hidden: boolean;
}

export interface UseAccordionResult {
  open: string[];
  toggle: (id: string) => boolean;
  setOpen: (id: string, open: boolean) => void;
  isOpen: (id: string) => boolean;
  getRootProps: () => AccordionRootProps;
  getItemProps: (id: string) => AccordionItemProps;
  getTriggerProps: (id: string) => AccordionTriggerProps;
  getPanelProps: (id: string) => AccordionPanelProps;
}

const NAV_KEYS = ["ArrowDown", "ArrowUp", "Home", "End"];

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

function focusById(elementId: string): void {
  const element = globalThis.document?.getElementById(elementId);
  if (element && typeof element.focus === "function") element.focus();
}

export function useAccordion(options: UseAccordionOptions): UseAccordionResult {
  const {
    id,
    items,
    disabled,
    open,
    defaultOpen,
    multiple = false,
    collapsible = true,
    onChange,
  } = options;

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const itemsKey = items.join("\u0000");
  const disabledKey = (disabled ?? []).join("\u0000");
  const controlledOpenKey = open !== undefined ? open.join("\u0000") : undefined;
  const initialOpenRef = useRef<readonly string[]>([]);
  // Keep the initial open list in sync with the controlled prop (if provided)
  // so recreated controllers always start from the current value.
  initialOpenRef.current = open ?? defaultOpen ?? [];
  const stateRef = useRef<readonly string[]>(initialOpenRef.current);

  const controller = useMemo(() => {
    const created = createAccordion({
      items,
      open: initialOpenRef.current,
      multiple,
      collapsible,
      onChange: (next: readonly string[]) => onChangeRef.current?.([...next]),
    });
    stateRef.current = created.open();
    return created;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemsKey, disabledKey, multiple, collapsible, controlledOpenKey]);

  const subscribe = useCallback(
    (onStoreChange: () => void) =>
      controller.subscribe((next: readonly string[]) => {
        stateRef.current = next;
        onStoreChange();
      }),
    [controller],
  );
  const getSnapshot = useCallback(() => stateRef.current, []);
  const storeOpen = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const openIds = open !== undefined ? open : storeOpen;

  const disabledSet = useMemo(() => new Set(disabled ?? []), [disabledKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const openSet = useMemo(() => new Set(openIds), [openIds]);

  const getRootProps = useCallback(
    (): AccordionRootProps => ({
      id,
      className: "bb-accordion",
      "data-bb-accordion": "",
      "data-bb-multiple": String(Boolean(multiple)),
      "data-bb-collapsible": String(Boolean(collapsible)),
    }),
    [id, multiple, collapsible],
  );

  const getItemProps = useCallback(
    (itemId: string): AccordionItemProps => ({
      className: cx(
        "bb-accordion__item",
        openSet.has(itemId) && "bb-accordion__item--open",
        disabledSet.has(itemId) && "bb-accordion__item--disabled",
      ),
    }),
    [openSet, disabledSet],
  );

  const getTriggerProps = useCallback(
    (itemId: string): AccordionTriggerProps => {
      const expanded = openSet.has(itemId);
      const isDisabled = disabledSet.has(itemId);
      return {
        type: "button",
        id: `${id}-trigger-${itemId}`,
        className: "bb-accordion__trigger",
        "aria-expanded": expanded,
        "aria-controls": `${id}-panel-${itemId}`,
        "data-bb-accordion-toggle": itemId,
        disabled: isDisabled,
        onClick: () => {
          if (isDisabled) return;
          controller.toggle(itemId);
        },
        onKeyDown: (event: ReactKeyboardEvent<TriggerElement>) => {
          if (!NAV_KEYS.includes(event.key)) return;
          event.preventDefault();
          let focusId = controller.handleKey(itemId, event.key);
          let guard = 0;
          while (focusId !== null && disabledSet.has(focusId) && focusId !== itemId && guard < items.length) {
            focusId = controller.handleKey(focusId, event.key);
            guard += 1;
          }
          if (focusId !== null && !disabledSet.has(focusId)) focusById(`${id}-trigger-${focusId}`);
        },
      };
    },
    [controller, openSet, disabledSet, id, items.length],
  );

  const getPanelProps = useCallback(
    (itemId: string): AccordionPanelProps => ({
      id: `${id}-panel-${itemId}`,
      className: "bb-accordion__panel",
      role: "region",
      "aria-labelledby": `${id}-trigger-${itemId}`,
      "data-bb-accordion-panel": itemId,
      hidden: !openSet.has(itemId),
    }),
    [openSet, id],
  );

  return {
    open: [...openIds],
    toggle: (itemId: string) => (disabledSet.has(itemId) ? false : controller.toggle(itemId)),
    setOpen: (itemId: string, next: boolean) => {
      if (disabledSet.has(itemId)) return;
      controller.setOpen(itemId, next);
    },
    isOpen: (itemId: string) => openSet.has(itemId),
    getRootProps,
    getItemProps,
    getTriggerProps,
    getPanelProps,
  };
}
