import type { ReactElement } from "react";

export interface SkipLinkProps {
  target?: string;
  label?: string;
  className?: string;
}

const TARGET_PATTERN = /^#[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function SkipLink({
  target = "#main",
  label = "Skip to content",
  className = "",
}: SkipLinkProps = {}): ReactElement {
  if (typeof target !== "string" || !TARGET_PATTERN.test(target)) {
    throw new TypeError('skip-link: target must be an id selector like "#main"');
  }
  if (typeof label !== "string" || label.trim() === "") {
    throw new TypeError("skip-link: label must be a non-empty string");
  }
  return (
    <a className={cx("bb-skip-link", className)} href={target}>
      {label}
    </a>
  );
}
