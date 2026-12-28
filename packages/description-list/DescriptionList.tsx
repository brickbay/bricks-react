import type { ReactElement } from "react";

export interface DescriptionItem {
  term: string;
  description: string;
}

export interface DescriptionListProps {
  items: DescriptionItem[];
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function DescriptionList({ items, className = "" }: DescriptionListProps): ReactElement {
  if (!Array.isArray(items) || items.length === 0) {
    throw new TypeError("description-list: items must be a non-empty array");
  }
  for (const item of items) {
    if (!item || typeof item.term !== "string" || item.term.trim() === "") {
      throw new TypeError("description-list: each item needs a non-empty term string");
    }
    if (typeof item.description !== "string") {
      throw new TypeError("description-list: each item needs a description string");
    }
  }
  return (
    <dl className={cx("bb-description-list", className)}>
      {items.map((item, index) => (
        <div key={`${item.term}-${index}`} className="bb-description-list__item">
          <dt className="bb-description-list__term">{item.term}</dt>
          <dd className="bb-description-list__description">{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}
