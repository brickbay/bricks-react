import type { ReactElement } from "react";

export interface ProgressProps {
  value?: number;
  max?: number;
  label: string;
  showValue?: boolean;
  indeterminate?: boolean;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  indeterminate = false,
  className = "",
}: ProgressProps): ReactElement {
  if (typeof label !== "string" || label.trim() === "") {
    throw new TypeError("progress: label must be a non-empty string");
  }
  if (typeof max !== "number" || !Number.isFinite(max) || max <= 0) {
    throw new RangeError("progress: max must be a positive number");
  }
  let clamped: number | null = null;
  let percent: number | null = null;
  if (!indeterminate) {
    if (typeof value !== "number" || Number.isNaN(value)) {
      throw new TypeError("progress: value must be a number unless indeterminate is true");
    }
    clamped = Math.min(Math.max(value, 0), max);
    percent = Math.round((clamped / max) * 100);
  }
  return (
    <div className={cx("bb-progress", className)}>
      <div className="bb-progress__header">
        <span className="bb-progress__label">{label}</span>
        {showValue && percent !== null ? (
          <span className="bb-progress__value">{percent}%</span>
        ) : null}
      </div>
      <progress
        className={cx("bb-progress__bar", indeterminate && "bb-progress__bar--indeterminate")}
        value={indeterminate ? undefined : (clamped ?? undefined)}
        max={indeterminate ? undefined : max}
        aria-label={label}
      />
    </div>
  );
}
