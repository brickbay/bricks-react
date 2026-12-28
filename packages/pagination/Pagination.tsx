import type { ReactElement } from "react";

export type PaginationEntry = number | "ellipsis";

export interface PaginationProps {
  current: number;
  total: number;
  hrefFor?: (page: number) => string;
  siblingCount?: number;
  ariaLabel?: string;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function paginationWindow(current: number, total: number, siblingCount = 1): PaginationEntry[] {
  if (!Number.isInteger(total) || total < 1) {
    throw new RangeError("pagination: total must be a positive integer");
  }
  if (!Number.isInteger(current) || current < 1 || current > total) {
    throw new RangeError("pagination: current must be an integer between 1 and total");
  }
  if (!Number.isInteger(siblingCount) || siblingCount < 0 || siblingCount > 3) {
    throw new RangeError("pagination: siblingCount must be an integer from 0 to 3");
  }
  const pages = new Set<number>([1, total]);
  for (let page = current - siblingCount; page <= current + siblingCount; page += 1) {
    if (page >= 1 && page <= total) pages.add(page);
  }
  const sorted = Array.from(pages).sort((a, b) => a - b);
  const entries: PaginationEntry[] = [];
  let previous = 0;
  for (const page of sorted) {
    if (previous !== 0 && page - previous > 1) entries.push("ellipsis");
    entries.push(page);
    previous = page;
  }
  return entries;
}

function pageHref(hrefFor: ((page: number) => string) | undefined, page: number): string | null {
  if (!hrefFor) return null;
  const href = hrefFor(page);
  if (typeof href !== "string" || href.trim() === "") {
    throw new TypeError("pagination: hrefFor must return a non-empty string");
  }
  const normalized = href.trim().toLowerCase();
  if (normalized.startsWith("javascript:") || normalized.startsWith("vbscript:")) {
    throw new TypeError("pagination: hrefFor must not return a script URL");
  }
  return href;
}

function pageControl(
  page: number,
  label: string,
  current: boolean,
  hrefFor: ((page: number) => string) | undefined,
): ReactElement {
  const className = cx("bb-pagination__page", current && "bb-pagination__current");
  if (current) {
    return (
      <span className={className} aria-current="page">
        {label}
      </span>
    );
  }
  const href = pageHref(hrefFor, page);
  if (href) {
    return (
      <a className={className} href={href}>
        {label}
      </a>
    );
  }
  return (
    <button className={className} type="button" data-page={page}>
      {label}
    </button>
  );
}

function edgeControl(
  page: number,
  label: string,
  enabled: boolean,
  rel: string,
  hrefFor: ((page: number) => string) | undefined,
): ReactElement {
  const className = cx("bb-pagination__page", "bb-pagination__edge");
  if (!enabled) {
    return (
      <span className={className} aria-disabled="true">
        {label}
      </span>
    );
  }
  const href = pageHref(hrefFor, page);
  if (href) {
    return (
      <a className={className} href={href} rel={rel} aria-label={label}>
        {label}
      </a>
    );
  }
  return (
    <button className={className} type="button" data-page={page} aria-label={label}>
      {label}
    </button>
  );
}

export function Pagination({
  current,
  total,
  hrefFor,
  siblingCount = 1,
  ariaLabel = "Pagination",
  className = "",
}: PaginationProps): ReactElement {
  if (!Number.isInteger(total) || total < 1) {
    throw new RangeError("pagination: total must be a positive integer");
  }
  if (!Number.isInteger(current) || current < 1 || current > total) {
    throw new RangeError("pagination: current must be an integer between 1 and total");
  }
  if (hrefFor !== undefined && typeof hrefFor !== "function") {
    throw new TypeError("pagination: hrefFor must be a function when provided");
  }
  if (typeof ariaLabel !== "string" || ariaLabel.trim() === "") {
    throw new TypeError("pagination: ariaLabel must be a non-empty string");
  }
  if (typeof className !== "string") {
    throw new TypeError("pagination: className must be a string");
  }
  const entries = paginationWindow(current, total, siblingCount);
  return (
    <nav className={cx("bb-pagination", className)} aria-label={ariaLabel}>
      <ul className="bb-pagination__list">
        <li className="bb-pagination__item">
          {edgeControl(current - 1, "Previous", current > 1, "prev", hrefFor)}
        </li>
        {entries.map((entry, index) =>
          entry === "ellipsis" ? (
            <li
              key={`gap-${index}`}
              className="bb-pagination__item bb-pagination__item--gap"
              aria-hidden="true"
            >
              <span className="bb-pagination__ellipsis">...</span>
            </li>
          ) : (
            <li key={`page-${entry}`} className="bb-pagination__item">
              {pageControl(entry, String(entry), entry === current, hrefFor)}
            </li>
          ),
        )}
        <li className="bb-pagination__item">
          {edgeControl(current + 1, "Next", current < total, "next", hrefFor)}
        </li>
      </ul>
    </nav>
  );
}
