import type { ReactElement, ReactNode } from "react";

export interface FieldAria {
  id: string;
  describedBy: string;
  invalid: boolean;
  required: boolean;
}

export type FieldControl = (aria: FieldAria) => ReactNode;

export interface FieldProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  control: FieldControl;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Field({
  id,
  label,
  hint = "",
  error = "",
  required = false,
  control,
  className = "",
}: FieldProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("field: id must be a non-empty valid HTML id");
  }
  if (typeof label !== "string" || label.trim() === "") {
    throw new TypeError("field: label must be a non-empty string");
  }
  if (typeof hint !== "string") {
    throw new TypeError("field: hint must be a string");
  }
  if (typeof error !== "string") {
    throw new TypeError("field: error must be a string");
  }
  if (typeof control !== "function") {
    throw new TypeError("field: control must be a function that returns React content");
  }
  const hintId = hint ? `${id}-hint` : "";
  const errorId = error ? `${id}-error` : "";
  const describedByValue = [hintId, errorId].filter(Boolean).join(" ");
  const invalid = Boolean(error);
  return (
    <div className={cx("bb-field", invalid && "bb-field--invalid", className)}>
      <label className="bb-field__label" htmlFor={id}>
        {label}
        {required ? (
          <span className="bb-field__required" aria-hidden="true">
            {" *"}
          </span>
        ) : null}
      </label>
      {hint ? (
        <p className="bb-field__hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      {control({ id, describedBy: describedByValue, invalid, required })}
      {error ? (
        <p className="bb-field__error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
