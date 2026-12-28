import type { ReactElement, ReactNode } from "react";

export interface PanelProps {
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  id?: string;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

let uidCounter = 0;

function nextPanelId(): string {
  uidCounter += 1;
  return `bb-panel-${uidCounter}`;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Panel({ title, children, footer, id, className = "" }: PanelProps): ReactElement {
  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    throw new TypeError("panel: title must be a non-empty string when provided");
  }
  if (id !== undefined && (typeof id !== "string" || !ID_PATTERN.test(id))) {
    throw new TypeError("panel: id must be a non-empty valid HTML id");
  }
  let sectionId: string | undefined = id;
  let headingId = "";
  if (title) {
    if (sectionId === undefined) sectionId = nextPanelId();
    headingId = `${sectionId}-title`;
  }
  return (
    <section
      className={cx("bb-panel", className)}
      id={sectionId}
      aria-labelledby={headingId || undefined}
    >
      {title ? (
        <header className="bb-panel__header">
          <h2 className="bb-panel__title" id={headingId}>
            {title}
          </h2>
        </header>
      ) : null}
      <div className="bb-panel__body">{children}</div>
      {footer !== undefined && footer !== null && footer !== false ? (
        <footer className="bb-panel__footer">{footer}</footer>
      ) : null}
    </section>
  );
}
