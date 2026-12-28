import { useCallback, useEffect, useRef } from "react";
import type { FormEvent, MouseEvent as ReactMouseEvent, ReactElement, ReactNode } from "react";
import { Icon } from "../../icons/index.tsx";
import { useOverlay } from "../../hooks/useOverlay.ts";

export const DIALOG_SIZES = ["sm", "md", "lg"] as const;
export type DialogSize = (typeof DIALOG_SIZES)[number];

export interface DialogProps {
  id: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: DialogSize;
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

export function Dialog({
  id,
  title,
  children,
  footer,
  size = "md",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  closeLabel = "Close",
  className = "",
}: DialogProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("dialog: id must be a non-empty valid HTML id");
  }
  if (typeof title !== "string" || title.trim() === "") {
    throw new TypeError("dialog: title must be a non-empty string");
  }
  if (!DIALOG_SIZES.includes(size)) {
    throw new RangeError(`dialog: unknown size "${size}"`);
  }
  if (typeof closeLabel !== "string" || closeLabel.trim() === "") {
    throw new TypeError("dialog: closeLabel must be a non-empty string");
  }
  if (openProp !== undefined && typeof openProp !== "boolean") {
    throw new TypeError("dialog: open must be a boolean");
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

  // Sync the React state with the native <dialog> showModal()/close() API.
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

  // Native close (Escape, form method=dialog) feeds back into the controller.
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
      className={cx("bb-dialog", `bb-dialog--${size}`, className)}
      id={id}
      aria-labelledby={titleId}
    >
      <div className="bb-dialog__panel">
        <header className="bb-dialog__header">
          <h2 className="bb-dialog__title" id={titleId}>
            {title}
          </h2>
          <form
            method="dialog"
            className="bb-dialog__close-form"
            onSubmit={handleCloseSubmit}
          >
            <button
              type="submit"
              className="bb-dialog__close"
              aria-label={closeLabel}
              onClick={handleCloseClick}
            >
              <Icon name="x" size={16} />
            </button>
          </form>
        </header>
        <div className="bb-dialog__body">{children}</div>
        {footer ? <footer className="bb-dialog__footer">{footer}</footer> : null}
      </div>
    </dialog>
  );
}
