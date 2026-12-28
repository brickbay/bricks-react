import type { ReactElement } from "react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  ariaLabel?: string;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

function assertHref(href: unknown): asserts href is string {
  if (typeof href !== "string" || href.trim() === "") {
    throw new TypeError("breadcrumb: item href must be a non-empty string");
  }
  const normalized = href.trim().toLowerCase();
  if (normalized.startsWith("javascript:") || normalized.startsWith("vbscript:")) {
    throw new TypeError("breadcrumb: item href must not use a script URL");
  }
}

export function Breadcrumb({
  items,
  ariaLabel = "Breadcrumb",
  className = "",
}: BreadcrumbProps): ReactElement {
  if (!Array.isArray(items) || items.length === 0) {
    throw new TypeError("breadcrumb: items must be a non-empty array");
  }
  if (typeof ariaLabel !== "string" || ariaLabel.trim() === "") {
    throw new TypeError("breadcrumb: ariaLabel must be a non-empty string");
  }
  return (
    <nav className={cx("bb-breadcrumb", className)} aria-label={ariaLabel}>
      <ol className="bb-breadcrumb__list">
        {items.map((item, index) => {
          if (!item || typeof item.label !== "string" || item.label.trim() === "") {
            throw new TypeError("breadcrumb: each item needs a non-empty label string");
          }
          if (item.href !== undefined) assertHref(item.href);
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="bb-breadcrumb__item">
              {index > 0 ? (
                <span className="bb-breadcrumb__separator" aria-hidden="true">
                  /
                </span>
              ) : null}
              {item.href ? (
                <a
                  className="bb-breadcrumb__link"
                  href={item.href}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </a>
              ) : (
                <span className="bb-breadcrumb__current" aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
