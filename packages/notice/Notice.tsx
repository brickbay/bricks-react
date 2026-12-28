import type { ReactElement, ReactNode } from "react";
import { Icon } from "../../icons/index.tsx";

export const NOTICE_TONES = ["info", "success", "warning", "danger"] as const;
export type NoticeTone = (typeof NOTICE_TONES)[number];

const TONE_ICONS: Record<NoticeTone, string> = {
  info: "info",
  success: "check",
  warning: "alert",
  danger: "alert",
};

export interface NoticeProps {
  tone?: NoticeTone;
  title?: string;
  children: ReactNode;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Notice({
  tone = "info",
  title,
  children,
  className = "",
}: NoticeProps): ReactElement {
  if (!NOTICE_TONES.includes(tone)) {
    throw new RangeError(`notice: unknown tone "${tone}"`);
  }
  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    throw new TypeError("notice: title must be a non-empty string when provided");
  }
  const role = tone === "danger" || tone === "warning" ? "alert" : "status";
  return (
    <div className={cx("bb-notice", `bb-notice--${tone}`, className)} role={role}>
      <Icon name={TONE_ICONS[tone]} size={20} className="bb-notice__icon" />
      <div className="bb-notice__content">
        {title ? <p className="bb-notice__title">{title}</p> : null}
        <div className="bb-notice__body">{children}</div>
      </div>
    </div>
  );
}
