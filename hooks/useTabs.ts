import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { createTabs } from "@brickbay/bricks-js-tabs";
import type { TabsActivation, TabsOrientation } from "@brickbay/bricks-js-tabs";

export interface UseTabsOptions {
  id: string;
  items: readonly string[];
  disabled?: readonly string[];
  selected?: string;
  defaultSelected?: string;
  activation?: TabsActivation;
  orientation?: TabsOrientation;
  loop?: boolean;
  onChange?: (selected: string) => void;
}

type TabElement = HTMLElement & { disabled?: boolean };

export interface TabsRootProps {
  id: string;
  className: string;
  "data-bb-tabs": string;
  "data-bb-activation": TabsActivation;
  "data-bb-orientation": TabsOrientation;
}

export interface TabsListProps {
  className: string;
  role: "tablist";
  "aria-orientation": TabsOrientation;
}

export interface TabsTabProps {
  type: "button";
  id: string;
  className: string;
  role: "tab";
  "aria-selected": boolean;
  "aria-controls": string;
  "aria-disabled": true | undefined;
  tabIndex: number;
  disabled: boolean;
  "data-bb-tab": string;
  onClick: () => void;
  onFocus: () => void;
  onKeyDown: (event: ReactKeyboardEvent<TabElement>) => void;
}

export interface TabsPanelProps {
  id: string;
  className: string;
  role: "tabpanel";
  "aria-labelledby": string;
  tabIndex: number;
  hidden: boolean;
  "data-bb-tab-panel": string;
}

export interface UseTabsResult {
  selected: string | null;
  select: (id: string) => boolean;
  getRootProps: () => TabsRootProps;
  getListProps: () => TabsListProps;
  getTabProps: (id: string) => TabsTabProps;
  getPanelProps: (id: string) => TabsPanelProps;
}

const NAV_KEYS = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End", "Enter", " "];

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

function focusById(elementId: string): void {
  const element = globalThis.document?.getElementById(elementId);
  if (element && typeof element.focus === "function") element.focus();
}

export function useTabs(options: UseTabsOptions): UseTabsResult {
  const {
    id,
    items,
    disabled,
    selected,
    defaultSelected,
    activation = "automatic",
    orientation = "horizontal",
    loop = true,
    onChange,
  } = options;

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const itemsKey = items.join("\u0000");
  const disabledKey = (disabled ?? []).join("\u0000");
  const initialSelectedRef = useRef<string | undefined>(selected ?? defaultSelected);
  const controlledRef = useRef(selected !== undefined);

  const controller = useMemo(
    () =>
      createTabs({
        items,
        disabled: disabled ?? [],
        selected: initialSelectedRef.current,
        activation,
        orientation,
        loop: loop ?? true,
        onChange: (next: string) => onChangeRef.current?.(next),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [itemsKey, disabledKey, activation, orientation, loop, selected !== undefined ? selected : ""],
  );

  // Re-sync the controller when the controlled `selected` prop changes.
  useEffect(() => {
    if (!controlledRef.current) return;
    if (selected !== undefined && controller.selected() !== selected) controller.select(selected);
  }, [controller, selected]);

  const subscribe = useCallback(
    (onStoreChange: () => void) => controller.subscribe(() => onStoreChange()),
    [controller],
  );
  const getSnapshot = useCallback(() => controller.selected(), [controller]);
  const storeSelected = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const current = selected !== undefined ? selected : storeSelected;

  // Roving tabindex: the selected tab is tabbable; in manual activation the
  // focused tab also becomes tabbable so arrow-key focus moves stay reachable.
  const [focusedId, setFocusedId] = useState<string | null>(null);
  useEffect(() => {
    setFocusedId(null);
  }, [current]);

  const disabledSet = useMemo(() => new Set(disabled ?? []), [disabledKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const getRootProps = useCallback(
    (): TabsRootProps => ({
      id,
      className: "bb-tabs",
      "data-bb-tabs": "",
      "data-bb-activation": activation,
      "data-bb-orientation": orientation,
    }),
    [id, activation, orientation],
  );

  const getListProps = useCallback(
    (): TabsListProps => ({
      className: "bb-tabs__list",
      role: "tablist",
      "aria-orientation": orientation,
    }),
    [orientation],
  );

  const getTabProps = useCallback(
    (itemId: string): TabsTabProps => {
      const active = current === itemId;
      const isDisabled = disabledSet.has(itemId);
      const tabbable = isDisabled ? false : focusedId !== null ? focusedId === itemId : active;
      return {
        type: "button",
        id: `${id}-tab-${itemId}`,
        className: cx(
          "bb-tabs__trigger",
          active && "bb-tabs__trigger--active",
          isDisabled && "bb-tabs__trigger--disabled",
        ),
        role: "tab",
        "aria-selected": active,
        "aria-controls": `${id}-panel-${itemId}`,
        "aria-disabled": isDisabled ? true : undefined,
        tabIndex: tabbable ? 0 : -1,
        disabled: isDisabled,
        "data-bb-tab": itemId,
        onClick: () => {
          controller.select(itemId);
        },
        onFocus: () => {
          setFocusedId(itemId);
        },
        onKeyDown: (event: ReactKeyboardEvent<TabElement>) => {
          if (!NAV_KEYS.includes(event.key)) return;
          event.preventDefault();
          const result = controller.handleKey(itemId, event.key);
          if (result.select !== null) controller.select(result.select);
          if (result.focus !== null) focusById(`${id}-tab-${result.focus}`);
        },
      };
    },
    [controller, current, disabledSet, focusedId, id],
  );

  const getPanelProps = useCallback(
    (itemId: string): TabsPanelProps => ({
      id: `${id}-panel-${itemId}`,
      className: "bb-tabs__panel",
      role: "tabpanel",
      "aria-labelledby": `${id}-tab-${itemId}`,
      tabIndex: 0,
      hidden: current !== itemId,
      "data-bb-tab-panel": itemId,
    }),
    [current, id],
  );

  return {
    selected: current,
    select: (itemId: string) => controller.select(itemId),
    getRootProps,
    getListProps,
    getTabProps,
    getPanelProps,
  };
}
