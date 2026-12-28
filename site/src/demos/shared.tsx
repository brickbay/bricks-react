import type { ReactElement, ReactNode } from "react";

/**
 * bricks-react components are presentational (their Props types mirror the HTML
 * brick options and do not include DOM event handlers), so demos that need a
 * click attach it to a thin wrapper around the real component. The rendered
 * markup is still the real component's.
 */
export function Clickable({
  onAction,
  children,
}: {
  onAction: () => void;
  children: ReactNode;
}): ReactElement {
  return (
    <span
      onClick={onAction}
      style={{ display: "inline-flex" }}
      data-demo-click=""
    >
      {children}
    </span>
  );
}
