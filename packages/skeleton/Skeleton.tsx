import type { CSSProperties, ReactElement } from "react";

export const SKELETON_VARIANTS = ["text", "block", "circle"] as const;
export type SkeletonVariant = (typeof SKELETON_VARIANTS)[number];

export interface SkeletonProps {
  variant?: SkeletonVariant;
  lines?: number;
  width?: string;
  height?: string;
  className?: string;
}

const DIMENSION_PATTERN = /^\d+(\.\d+)?(px|rem|em|%|ch|vw|vh)$/;

function assertDimension(name: string, value: unknown): asserts value is string {
  if (typeof value !== "string" || !DIMENSION_PATTERN.test(value)) {
    throw new TypeError(`skeleton: ${name} must be a positive CSS length like "12rem" or "60%"`);
  }
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Skeleton({
  variant = "text",
  lines = 1,
  width,
  height,
  className = "",
}: SkeletonProps = {}): ReactElement {
  if (!SKELETON_VARIANTS.includes(variant)) {
    throw new RangeError(`skeleton: unknown variant "${variant}"`);
  }
  if (!Number.isInteger(lines) || lines < 1 || lines > 10) {
    throw new RangeError("skeleton: lines must be an integer from 1 to 10");
  }
  if (width !== undefined) assertDimension("width", width);
  if (height !== undefined) assertDimension("height", height);

  const base: CSSProperties = {};
  if (width) base.width = width;
  if (height) base.height = height;

  const bars: ReactElement[] = [];
  for (let index = 0; index < lines; index += 1) {
    const isLast = lines > 1 && index === lines - 1 && !width;
    const style: CSSProperties = isLast ? { ...base, width: "60%" } : base;
    bars.push(
      <span
        key={index}
        className={cx("bb-skeleton", `bb-skeleton--${variant}`)}
        style={width || height || isLast ? style : undefined}
      />,
    );
  }
  return (
    <div className={cx("bb-skeleton-group", className)} aria-hidden="true">
      {bars}
    </div>
  );
}
