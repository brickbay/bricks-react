import type { ReactElement } from "react";

export interface ListProps {
  items: Array<string | number>;
  ordered?: boolean;
  empty?: string;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function List({
  items,
  ordered = false,
  empty = "No items",
  className = "",
}: ListProps): ReactElement {
  if (!Array.isArray(items)) {
    throw new TypeError("list: items must be an array");
  }
  for (const item of items) {
    if (typeof item !== "string" && typeof item !== "number") {
      throw new TypeError("list: items must be strings or numbers");
    }
  }
  if (typeof empty !== "string") {
    throw new TypeError("list: empty must be a string");
  }
  if (items.length === 0) {
    return <p className={cx("bb-list__empty", className)}>{empty}</p>;
  }
  const items_ = items.map((item, index) => (
    <li key={index} className="bb-list__item">
      {item}
    </li>
  ));
  const classes = cx("bb-list", ordered && "bb-list--ordered", className);
  return ordered ? (
    <ol className={classes}>{items_}</ol>
  ) : (
    <ul className={classes}>{items_}</ul>
  );
}
