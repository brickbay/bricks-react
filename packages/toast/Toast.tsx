import type { MouseEvent as ReactMouseEvent, ReactElement, ReactNode } from "react";
import { Icon } from "../../icons/index.tsx";

export const TOAST_TONES = ["info", "success", "warning", "danger"] as const;
export type ToastTone = (typeof TOAST_TONES)[number];

const TONE_ICONS: Record<ToastTone, string> = {
  info: "info",
  success: "check",
  warning: "alert",
  danger: "alert",
};

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

export interface ToastProps {
  tone?: ToastTone;
  title?: string;
  children: ReactNode;
  id?: string;
  dismissible?: boolean;
  dismissLabel?: string;
  onDismiss?: () => void;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Toast({
  tone = "info",
  title,
  children,
  id,
  dismissible = true,
  dismissLabel = "Dismiss",
  onDismiss,
  className = "",
}: ToastProps): ReactElement {
  if (!TOAST_TONES.includes(tone)) {
    throw new RangeError(`toast: unknown tone "${tone}"`);
  }
  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    throw new TypeError("toast: title must be a non-empty string when provided");
  }
  if (id !== undefined && (typeof id !== "string" || !ID_PATTERN.test(id))) {
    throw new TypeError("toast: id must be a non-empty valid HTML id");
  }
  if (typeof dismissible !== "boolean") {
    throw new TypeError("toast: dismissible must be a boolean");
  }
  if (typeof dismissLabel !== "string" || dismissLabel.trim() === "") {
    throw new TypeError("toast: dismissLabel must be a non-empty string");
  }
  const role = tone === "danger" || tone === "warning" ? "alert" : "status";
  const handleDismiss = (event: ReactMouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();
    onDismiss?.();
  };
  return (
    <div className={cx("bb-toast", `bb-toast--${tone}`, className)} id={id} role={role}>
      <Icon name={TONE_ICONS[tone]} size={18} className="bb-toast__icon" />
      <div className="bb-toast__content">
        {title ? <p className="bb-toast__title">{title}</p> : null}
        <div className="bb-toast__body">{children}</div>
      </div>
      {dismissible ? (
        <button
          type="button"
          className="bb-toast__close"
          data-bb-toast-dismiss=""
          aria-label={dismissLabel}
          onClick={handleDismiss}
        >
          <Icon name="x" size={14} />
        </button>
      ) : null}
    </div>
  );
}
