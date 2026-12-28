import type { ReactElement, ReactNode } from "react";
import { Icon } from "../../icons/index.tsx";

export interface EmptyStateProps {
  title: string;
  description?: string;
  iconName?: string;
  actions?: ReactNode;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function EmptyState({
  title,
  description,
  iconName,
  actions,
  className = "",
}: EmptyStateProps): ReactElement {
  if (typeof title !== "string" || title.trim() === "") {
    throw new TypeError("empty-state: title must be a non-empty string");
  }
  if (description !== undefined && typeof description !== "string") {
    throw new TypeError("empty-state: description must be a string");
  }
  return (
    <div className={cx("bb-empty-state", className)}>
      {iconName ? (
        <div className="bb-empty-state__icon">
          <Icon name={iconName} size={28} />
        </div>
      ) : null}
      <p className="bb-empty-state__title">{title}</p>
      {description ? <p className="bb-empty-state__description">{description}</p> : null}
      {actions ? <div className="bb-empty-state__actions">{actions}</div> : null}
    </div>
  );
}
