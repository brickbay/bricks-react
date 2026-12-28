import type { ReactElement } from "react";

export interface InputProps {
  id: string;
  name?: string;
  type?: string;
  value?: string;
  placeholder?: string;
  describedBy?: string;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  autocomplete?: string;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Input({
  id,
  name,
  type = "text",
  value = "",
  placeholder,
  describedBy = "",
  invalid = false,
  required = false,
  disabled = false,
  readonly = false,
  autocomplete,
  className = "",
}: InputProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("input: id must be a non-empty valid HTML id");
  }
  if (describedBy !== "" && typeof describedBy !== "string") {
    throw new TypeError("input: describedBy must be a string");
  }
  return (
    <input
      className={cx("bb-input", invalid && "bb-input--invalid", className)}
      id={id}
      name={name}
      type={type}
      defaultValue={value}
      placeholder={placeholder}
      aria-describedby={describedBy || undefined}
      aria-invalid={invalid ? "true" : undefined}
      required={required}
      disabled={disabled}
      readOnly={readonly}
      autoComplete={autocomplete}
    />
  );
}
