import type { ReactElement, ReactNode } from "react";

export const TOOLTIP_SIDES = ["top", "bottom", "left", "right"] as const;
export type TooltipSide = (typeof TOOLTIP_SIDES)[number];

export interface TooltipProps {
  id: string;
  label: string;
  children: ReactNode;
  side?: TooltipSide;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Tooltip({
  id,
  label,
  children,
  side = "top",
  className = "",
}: TooltipProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("tooltip: id must be a non-empty valid HTML id");
  }
  if (typeof label !== "string" || label.trim() === "") {
    throw new TypeError("tooltip: label must be a non-empty string");
  }
  if (!TOOLTIP_SIDES.includes(side)) {
    throw new RangeError(`tooltip: unknown side "${side}"`);
  }
  return (
    <span className={cx("bb-tooltip", className)} id={id} data-bb-tooltip="">
      <span
        className="bb-tooltip__trigger"
        tabIndex={0}
        aria-describedby={`${id}-content`}
        data-bb-tooltip-trigger=""
      >
        {children}
      </span>
      <span
        className={cx("bb-tooltip__content", `bb-tooltip__content--${side}`)}
        role="tooltip"
        id={`${id}-content`}
        data-bb-tooltip-content=""
      >
        {label}
      </span>
    </span>
  );
}
