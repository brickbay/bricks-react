import type { ReactElement } from "react";

export interface TextareaProps {
  id: string;
  name?: string;
  value?: string;
  rows?: number;
  placeholder?: string;
  describedBy?: string;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Textarea({
  id,
  name,
  value = "",
  rows = 4,
  placeholder,
  describedBy = "",
  invalid = false,
  required = false,
  disabled = false,
  readonly = false,
  className = "",
}: TextareaProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("textarea: id must be a non-empty valid HTML id");
  }
  if (!Number.isInteger(rows) || rows <= 0) {
    throw new RangeError("textarea: rows must be a positive integer");
  }
  if (describedBy !== "" && typeof describedBy !== "string") {
    throw new TypeError("textarea: describedBy must be a string");
  }
  return (
    <textarea
      className={cx("bb-textarea", invalid && "bb-textarea--invalid", className)}
      id={id}
      name={name}
      rows={rows}
      placeholder={placeholder}
      aria-describedby={describedBy || undefined}
      aria-invalid={invalid ? "true" : undefined}
      required={required}
      disabled={disabled}
      readOnly={readonly}
      defaultValue={value}
    />
  );
}
