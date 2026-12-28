import type { ReactElement } from "react";

export const SPINNER_SIZES = ["sm", "md", "lg"] as const;
export type SpinnerSize = (typeof SPINNER_SIZES)[number];

export interface SpinnerProps {
  label?: string;
  size?: SpinnerSize;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Spinner({ label, size = "md", className = "" }: SpinnerProps = {}): ReactElement {
  if (!SPINNER_SIZES.includes(size)) {
    throw new RangeError(`spinner: unknown size "${size}"`);
  }
  if (label !== undefined && (typeof label !== "string" || label.trim() === "")) {
    throw new TypeError("spinner: label must be a non-empty string when provided");
  }
  if (!label) {
    return (
      <span
        className={cx("bb-spinner", `bb-spinner--${size}`, className)}
        aria-hidden="true"
      >
        <span className="bb-spinner__ring" aria-hidden="true" />
      </span>
    );
  }
  return (
    <span className={cx("bb-spinner", `bb-spinner--${size}`, className)} role="status">
      <span className="bb-spinner__ring" aria-hidden="true" />
      <span className="bb-visually-hidden">{label}</span>
    </span>
  );
}
