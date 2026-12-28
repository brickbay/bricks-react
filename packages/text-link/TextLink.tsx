import type { ReactElement, ReactNode } from "react";

export const TEXT_LINK_VARIANTS = ["default", "subtle"] as const;
export type TextLinkVariant = (typeof TEXT_LINK_VARIANTS)[number];

export interface TextLinkProps {
  href: string;
  children: ReactNode;
  variant?: TextLinkVariant;
  external?: boolean;
  current?: boolean;
  ariaLabel?: string;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

function assertSafeHref(href: unknown): asserts href is string {
  if (typeof href !== "string" || href.trim() === "") {
    throw new TypeError("text-link: href must be a non-empty string");
  }
  const normalized = href.trim().toLowerCase();
  if (normalized.startsWith("javascript:") || normalized.startsWith("vbscript:")) {
    throw new TypeError("text-link: href must not use a script URL");
  }
  if (/[\u0000-\u001f\u007f]/.test(href)) {
    throw new TypeError("text-link: href must not contain control characters");
  }
}

export function TextLink({
  href,
  children,
  variant = "default",
  external = false,
  current = false,
  ariaLabel,
  className = "",
}: TextLinkProps): ReactElement {
  assertSafeHref(href);
  if (!TEXT_LINK_VARIANTS.includes(variant)) {
    throw new RangeError(`text-link: unknown variant "${variant}"`);
  }
  if (ariaLabel !== undefined && (typeof ariaLabel !== "string" || ariaLabel.trim() === "")) {
    throw new TypeError("text-link: ariaLabel must be a non-empty string when provided");
  }
  return (
    <a
      className={cx("bb-text-link", variant !== "default" && `bb-text-link--${variant}`, className)}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-current={current ? "page" : undefined}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
