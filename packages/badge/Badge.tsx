import type { ReactElement } from "react";

export const BADGE_TONES = ["neutral", "info", "success", "warning", "danger"] as const;
export type BadgeTone = (typeof BADGE_TONES)[number];

export interface BadgeProps {
  label: string;
  tone?: BadgeTone;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Badge({ label, tone = "neutral", className = "" }: BadgeProps): ReactElement {
  if (typeof label !== "string" || label.trim() === "") {
    throw new TypeError("badge: label must be a non-empty string");
  }
  if (!BADGE_TONES.includes(tone)) {
    throw new RangeError(`badge: unknown tone "${tone}"`);
  }
  return <span className={cx("bb-badge", `bb-badge--${tone}`, className)}>{label}</span>;
}
