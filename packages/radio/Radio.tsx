import type { ReactElement } from "react";

export interface RadioProps {
  id: string;
  name: string;
  value?: string;
  label: string;
  checked?: boolean;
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

export function Radio({
  id,
  name,
  value = "on",
  label,
  checked = false,
  describedBy = "",
  invalid = false,
  required = false,
  disabled = false,
  className = "",
}: RadioProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("radio: id must be a non-empty valid HTML id");
  }
  if (typeof name !== "string" || name.trim() === "") {
    throw new TypeError("radio: name must be a non-empty string");
  }
  if (typeof label !== "string" || label.trim() === "") {
    throw new TypeError("radio: label must be a non-empty string");
  }
  if (describedBy !== "" && typeof describedBy !== "string") {
    throw new TypeError("radio: describedBy must be a string");
  }
  return (
    <div className={cx("bb-radio", invalid && "bb-radio--invalid", className)}>
      <label className="bb-radio__label" htmlFor={id}>
        <input
          className="bb-radio__input"
          id={id}
          name={name}
          type="radio"
          value={value}
          defaultChecked={Boolean(checked)}
          disabled={Boolean(disabled)}
          required={Boolean(required)}
          aria-describedby={describedBy || undefined}
          aria-invalid={invalid ? "true" : undefined}
        />
        <span className="bb-radio__text">{label}</span>
      </label>
    </div>
  );
}
