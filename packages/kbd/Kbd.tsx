import { Fragment } from "react";
import type { ReactElement } from "react";

export interface KbdProps {
  keys: string | string[];
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Kbd({ keys, className = "" }: KbdProps): ReactElement {
  const parts = typeof keys === "string" ? keys.split("+").map((part) => part.trim()) : keys;
  if (!Array.isArray(parts) || parts.length === 0) {
    throw new TypeError("kbd: keys must be a non-empty string or array of strings");
  }
  const cleaned = parts.map((part) => {
    if (typeof part !== "string" || part.trim() === "") {
      throw new TypeError("kbd: each key must be a non-empty string");
    }
    return part.trim();
  });
  return (
    <span className={cx("bb-kbd-group", className)}>
      {cleaned.map((key, index) => (
        <Fragment key={`${key}-${index}`}>
          {index > 0 ? (
            <span className="bb-kbd__plus" aria-hidden="true">
              +
            </span>
          ) : null}
          <kbd className="bb-kbd">{key}</kbd>
        </Fragment>
      ))}
    </span>
  );
}
