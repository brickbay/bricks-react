// Shared internal icon helper for bricks-react components.
// Inline SVG components mirroring the bricks-css icon set (24x24, stroke
// currentColor, stroke-width 2, round caps). Not a brick: no brick.json.

import type { ReactElement } from "react";

const ICONS = {
  check: <path d="M20 6 9 17l-5-5" />,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  search: <circle cx="11" cy="11" r="7" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "chevron-right": <path d="m9 6 6 6-6 6" />,
  "chevron-left": <path d="m15 18-6-6 6-6" />,
  "chevron-up": <path d="m18 15-6-6-6 6" />,
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </>
  ),
  alert: (
    <>
      <path d="M12 9v4M12 17h.01" />
      <path d="M10.3 3.9 2.4 17a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
    </>
  ),
  loader: (
    <path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
  ),
  "more-horizontal": (
    <>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </>
  ),
  user: (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  monitor: (
    <>
      <rect width="20" height="14" x="2" y="3" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
} as const;

export type IconName = keyof typeof ICONS;

export const ICON_NAMES: readonly IconName[] = Object.freeze(
  Object.keys(ICONS) as IconName[],
);

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export interface IconProps {
  name: string;
  size?: number;
  label?: string;
  className?: string;
}

export function Icon({ name, size = 16, label, className = "" }: IconProps): ReactElement {
  const paths = (ICONS as Record<string, ReactElement | undefined>)[name];
  if (!paths) {
    throw new RangeError(`icon: unknown icon "${name}"`);
  }
  if (typeof size !== "number" || !Number.isFinite(size) || size <= 0) {
    throw new RangeError("icon: size must be a positive number");
  }
  return (
    <svg
      className={cx("bb-icon", className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : "true"}
      aria-label={label}
      role={label ? "img" : undefined}
    >
      {paths}
    </svg>
  );
}
