import type { ReactElement } from "react";

export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  id: string;
  name?: string;
  options: SelectOption[];
  value?: string | number;
  placeholder?: string;
  describedBy?: string;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Select({
  id,
  name,
  options,
  value = "",
  placeholder = "",
  describedBy = "",
  invalid = false,
  required = false,
  disabled = false,
  className = "",
}: SelectProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("select: id must be a non-empty valid HTML id");
  }
  if (!Array.isArray(options) || options.length === 0) {
    throw new TypeError("select: options must be a non-empty array");
  }
  for (const option of options) {
    if (
      !option ||
      (typeof option.value !== "string" && typeof option.value !== "number") ||
      typeof option.label !== "string"
    ) {
      throw new TypeError("select: each option needs a string or number value and a string label");
    }
  }
  if (typeof placeholder !== "string") {
    throw new TypeError("select: placeholder must be a string");
  }
  if (describedBy !== "" && typeof describedBy !== "string") {
    throw new TypeError("select: describedBy must be a string");
  }
  const selectedValue = String(value ?? "");
  return (
    <select
      className={cx("bb-select", invalid && "bb-select--invalid", className)}
      id={id}
      name={name}
      defaultValue={selectedValue}
      aria-describedby={describedBy || undefined}
      aria-invalid={invalid ? "true" : undefined}
      required={required}
      disabled={disabled}
    >
      {placeholder ? (
        <option value="" disabled={Boolean(required)}>
          {placeholder}
        </option>
      ) : null}
      {options.map((option) => (
        <option
          key={String(option.value)}
          value={String(option.value)}
          disabled={Boolean(option.disabled)}
        >
          {option.label}
        </option>
      ))}
    </select>
  );
}
