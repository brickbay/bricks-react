import type { ReactElement, ReactNode } from "react";

export const SECTION_HEADING_LEVELS = [2, 3, 4] as const;
export type SectionHeadingLevel = (typeof SECTION_HEADING_LEVELS)[number];

export interface SectionHeadingProps {
  title: string;
  level?: SectionHeadingLevel;
  id?: string;
  eyebrow?: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function SectionHeading({
  title,
  level = 2,
  id,
  eyebrow,
  description,
  actions,
  className = "",
}: SectionHeadingProps): ReactElement {
  if (typeof title !== "string" || title.trim() === "") {
    throw new TypeError("section-heading: title must be a non-empty string");
  }
  if (!SECTION_HEADING_LEVELS.includes(level)) {
    throw new RangeError(`section-heading: level must be 2, 3, or 4, got ${level}`);
  }
  if (id !== undefined && (typeof id !== "string" || !ID_PATTERN.test(id))) {
    throw new TypeError("section-heading: id must be a non-empty valid HTML id");
  }
  if (eyebrow !== undefined && typeof eyebrow !== "string") {
    throw new TypeError("section-heading: eyebrow must be a string");
  }
  if (description !== undefined && typeof description !== "string") {
    throw new TypeError("section-heading: description must be a string");
  }
  const Heading = `h${level}` as "h2" | "h3" | "h4";
  return (
    <div className={cx("bb-section-heading", className)}>
      <div className="bb-section-heading__main">
        {eyebrow ? <p className="bb-section-heading__eyebrow">{eyebrow}</p> : null}
        <Heading className="bb-section-heading__title" id={id}>
          {title}
        </Heading>
        {description ? (
          <p className="bb-section-heading__description">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="bb-section-heading__actions">{actions}</div> : null}
    </div>
  );
}
