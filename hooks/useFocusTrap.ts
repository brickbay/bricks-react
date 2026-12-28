import { useEffect, useRef } from "react";
import { createFocusTrap } from "@brickbay/bricks-js-focus-trap";
import type { FocusTrapOptions } from "@brickbay/bricks-js-focus-trap";

export interface UseFocusTrapOptions {
  active?: boolean;
  onEscape?: () => void;
  initialFocus?: FocusTrapOptions["initialFocus"];
  returnFocus?: boolean;
}

export interface FocusTrapTarget {
  readonly current: HTMLElement | null;
}

/**
 * Trap focus inside a container ref using @brickbay/bricks-js-focus-trap.
 * Activates/deactivates in an effect as `active` changes.
 */
export function useFocusTrap(
  ref: FocusTrapTarget,
  options: UseFocusTrapOptions = {},
): void {
  const { active = true, onEscape, initialFocus, returnFocus } = options;
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!active) return;
    const container = ref.current;
    if (!container) return;
    const trap = createFocusTrap(container, {
      initialFocus,
      returnFocus,
      onEscape: () => onEscapeRef.current?.(),
    });
    trap.activate();
    return () => trap.deactivate();
  }, [active, ref, initialFocus, returnFocus]);
}
