import type { ReactElement, ReactNode } from "react";

export interface PageIntroProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function PageIntro({
  title,
  description,
  actions,
  className = "",
}: PageIntroProps): ReactElement {
  if (typeof title !== "string" || title.trim() === "") {
    throw new TypeError("page-intro: title must be a non-empty string");
  }
  if (description !== undefined && typeof description !== "string") {
    throw new TypeError("page-intro: description must be a string when provided");
  }
  return (
    <header className={cx("bb-page-intro", className)}>
      <div className="bb-page-intro__text">
        <h1 className="bb-page-intro__title">{title}</h1>
        {description ? <p className="bb-page-intro__description">{description}</p> : null}
      </div>
      {actions ? <div className="bb-page-intro__actions">{actions}</div> : null}
    </header>
  );
}
