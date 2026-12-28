import type { ReactElement } from "react";

export interface DividerProps {
  label?: string;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Divider({ label, className = "" }: DividerProps = {}): ReactElement {
  if (label !== undefined && (typeof label !== "string" || label.trim() === "")) {
    throw new TypeError("divider: label must be a non-empty string when provided");
  }
  if (label) {
    return (
      <div
        className={cx("bb-divider", "bb-divider--labelled", className)}
        role="separator"
        aria-label={label}
      >
        <span className="bb-divider__label" aria-hidden="true">
          {label}
        </span>
      </div>
    );
  }
  return <hr className={cx("bb-divider", className)} />;
}
