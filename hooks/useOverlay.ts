import { useCallback, useMemo, useRef, useSyncExternalStore } from "react";
import { createOverlay } from "@brickbay/bricks-js-overlay";
import type { OverlayReason } from "@brickbay/bricks-js-overlay";

export interface UseOverlayOptions {
  id?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean, reason: OverlayReason) => void;
}

export interface OverlayTriggerProps {
  type: "button";
  id: string;
  className: string;
  "aria-haspopup": "dialog";
  "aria-expanded": boolean;
  "aria-controls": string;
  "data-bb-popover-trigger": string;
  onClick: () => void;
}

export interface OverlayContentProps {
  id: string;
  role: "dialog";
  "aria-labelledby": string;
  "data-bb-popover-content": string;
  hidden: boolean;
}

export interface OverlayBackdropProps {
  className: string;
  hidden: boolean;
  onClick: () => void;
}

export interface UseOverlayResult {
  open: boolean;
  setOpen: (open: boolean) => void;
  close: (reason?: OverlayReason) => void;
  toggle: () => void;
  getTriggerProps: () => OverlayTriggerProps;
  getContentProps: () => OverlayContentProps;
  getBackdropProps: () => OverlayBackdropProps;
}

export function useOverlay(options: UseOverlayOptions = {}): UseOverlayResult {
  const { id = "bb-overlay", open: openProp, defaultOpen = false, onOpenChange } = options;

  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;

  const controlledOpenKey = openProp !== undefined ? String(openProp) : "";
  const initialOpenRef = useRef<boolean>(false);
  // Always rebuild the controller from the current prop so a changed
  // controlled `open` value is reflected immediately.
  initialOpenRef.current = openProp ?? defaultOpen;

  const controller = useMemo(
    () =>
      createOverlay({
        open: initialOpenRef.current,
        onOpenChange: (next: boolean, reason: OverlayReason) =>
          onOpenChangeRef.current?.(next, reason),
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [controlledOpenKey],
  );

  const subscribe = useCallback(
    (onStoreChange: () => void) => controller.subscribe(() => onStoreChange()),
    [controller],
  );
  const getSnapshot = useCallback(() => controller.isOpen(), [controller]);
  const storeOpen = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const open = openProp !== undefined ? openProp : storeOpen;

  const getTriggerProps = useCallback(
    (): OverlayTriggerProps => ({
      type: "button",
      id: `${id}-trigger`,
      className: "bb-popover__trigger",
      "aria-haspopup": "dialog",
      "aria-expanded": open,
      "aria-controls": `${id}-content`,
      "data-bb-popover-trigger": "",
      onClick: () => {
        if (open) controller.close("programmatic");
        else controller.open();
      },
    }),
    [controller, id, open],
  );

  const getContentProps = useCallback(
    (): OverlayContentProps => ({
      id: `${id}-content`,
      role: "dialog",
      "aria-labelledby": `${id}-trigger`,
      "data-bb-popover-content": "",
      hidden: !open,
    }),
    [id, open],
  );

  const getBackdropProps = useCallback(
    (): OverlayBackdropProps => ({
      className: "bb-overlay__backdrop",
      hidden: !open,
      onClick: () => controller.backdropClick(),
    }),
    [controller, open],
  );

  const setOpen = useCallback(
    (next: boolean) => {
      if (next) controller.open();
      else controller.close("programmatic");
    },
    [controller],
  );
  const close = useCallback(
    (reason?: OverlayReason) => controller.close(reason ?? "programmatic"),
    [controller],
  );
  const toggle = useCallback(() => controller.toggle(), [controller]);

  return {
    open,
    setOpen,
    close,
    toggle,
    getTriggerProps,
    getContentProps,
    getBackdropProps,
  };
}
