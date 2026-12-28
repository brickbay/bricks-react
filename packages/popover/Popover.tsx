import { useCallback, useEffect, useRef } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactElement, ReactNode } from "react";
import { useOverlay } from "../../hooks/useOverlay.ts";

export const POPOVER_SIDES = ["top", "bottom", "left", "right"] as const;
export type PopoverSide = (typeof POPOVER_SIDES)[number];

export const POPOVER_ALIGNS = ["start", "center", "end"] as const;
export type PopoverAlign = (typeof POPOVER_ALIGNS)[number];

export interface PopoverProps {
  id: string;
  trigger: string;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: PopoverSide;
  align?: PopoverAlign;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Popover({
  id,
  trigger,
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  side = "bottom",
  align = "center",
  className = "",
}: PopoverProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("popover: id must be a non-empty valid HTML id");
  }
  if (typeof trigger !== "string" || trigger.trim() === "") {
    throw new TypeError("popover: trigger must be a non-empty string");
  }
  if (!POPOVER_SIDES.includes(side)) {
    throw new RangeError(`popover: unknown side "${side}"`);
  }
  if (!POPOVER_ALIGNS.includes(align)) {
    throw new RangeError(`popover: unknown align "${align}"`);
  }
  if (openProp !== undefined && typeof openProp !== "boolean") {
    throw new TypeError("popover: open must be a boolean");
  }

  const overlay = useOverlay({
    id,
    open: openProp,
    defaultOpen,
    onOpenChange: (next: boolean) => onOpenChange?.(next),
  });
  const { open, close } = overlay;
  const rootRef = useRef<HTMLDivElement>(null);

  // Close on outside click (pointer down outside the trigger/content root).
  useEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    const doc = root?.ownerDocument ?? globalThis.document;
    if (!doc) return;
    const handlePointerDown = (event: Event): void => {
      const target = event.target as Node | null;
      if (root && target && root.contains(target)) return;
      close("backdrop");
    };
    doc.addEventListener("mousedown", handlePointerDown);
    return () => doc.removeEventListener("mousedown", handlePointerDown);
  }, [open, close]);

  const handleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>): void => {
      if (event.key !== "Escape" || !open) return;
      event.preventDefault();
      event.stopPropagation();
      close("escape");
    },
    [open, close],
  );

  const triggerProps = overlay.getTriggerProps();
  const contentProps = overlay.getContentProps();

  return (
    <div
      ref={rootRef}
      className={cx("bb-popover", className)}
      id={id}
      data-bb-popover=""
      onKeyDown={handleKeyDown}
    >
      <button {...triggerProps}>{trigger}</button>
      <div
        {...contentProps}
        className={cx(
          "bb-popover__content",
          `bb-popover__content--${side}`,
          `bb-popover__content--${align}`,
        )}
      >
        {children}
      </div>
    </div>
  );
}
