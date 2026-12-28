import { useCallback, useEffect, useRef } from "react";
import type { FormEvent, MouseEvent as ReactMouseEvent, ReactElement, ReactNode } from "react";
import { Icon } from "../../icons/index.tsx";
import { useOverlay } from "../../hooks/useOverlay.ts";

export const DRAWER_SIDES = ["left", "right", "top", "bottom"] as const;
export type DrawerSide = (typeof DRAWER_SIDES)[number];

export interface DrawerProps {
  id: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  side?: DrawerSide;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeLabel?: string;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Drawer({
  id,
  title,
  children,
  footer,
  side = "right",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  closeLabel = "Close",
  className = "",
}: DrawerProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("drawer: id must be a non-empty valid HTML id");
  }
  if (typeof title !== "string" || title.trim() === "") {
    throw new TypeError("drawer: title must be a non-empty string");
  }
  if (!DRAWER_SIDES.includes(side)) {
    throw new RangeError(`drawer: unknown side "${side}"`);
  }
  if (typeof closeLabel !== "string" || closeLabel.trim() === "") {
    throw new TypeError("drawer: closeLabel must be a non-empty string");
  }
  if (openProp !== undefined && typeof openProp !== "boolean") {
    throw new TypeError("drawer: open must be a boolean");
  }

  const overlay = useOverlay({
    id,
    open: openProp,
    defaultOpen,
    onOpenChange: (next: boolean) => onOpenChange?.(next),
  });
  const isOpen = overlay.open;
  const close = overlay.close;
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `${id}-title`;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) {
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      }
    } else if (dialog.open) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleNativeClose = (): void => {
      close("programmatic");
    };
    dialog.addEventListener("close", handleNativeClose);
    return () => dialog.removeEventListener("close", handleNativeClose);
  }, [close, isOpen]);

  const handleCloseClick = useCallback(
    (event: ReactMouseEvent<HTMLButtonElement>): void => {
      event.preventDefault();
      close("programmatic");
    },
    [close],
  );
  const handleCloseSubmit = useCallback((event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
  }, []);

  return (
    <dialog
      ref={ref}
      className={cx("bb-drawer", `bb-drawer--${side}`, className)}
      id={id}
      aria-labelledby={titleId}
    >
      <div className="bb-drawer__panel">
        <header className="bb-drawer__header">
          <h2 className="bb-drawer__title" id={titleId}>
            {title}
          </h2>
          <form
            method="dialog"
            className="bb-drawer__close-form"
            onSubmit={handleCloseSubmit}
          >
            <button
              type="submit"
              className="bb-drawer__close"
              aria-label={closeLabel}
              onClick={handleCloseClick}
            >
              <Icon name="x" size={16} />
            </button>
          </form>
        </header>
        <div className="bb-drawer__body">{children}</div>
        {footer ? <footer className="bb-drawer__footer">{footer}</footer> : null}
      </div>
    </dialog>
  );
}
