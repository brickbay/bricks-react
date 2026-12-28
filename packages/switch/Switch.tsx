import type { ReactElement } from "react";

export interface SwitchProps {
  id: string;
  name?: string;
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

export function Switch({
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
}: SwitchProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("switch: id must be a non-empty valid HTML id");
  }
  if (typeof label !== "string" || label.trim() === "") {
    throw new TypeError("switch: label must be a non-empty string");
  }
  if (describedBy !== "" && typeof describedBy !== "string") {
    throw new TypeError("switch: describedBy must be a string");
  }
  return (
    <div className={cx("bb-switch", invalid && "bb-switch--invalid", className)}>
      <label className="bb-switch__label" htmlFor={id}>
        <input
          className="bb-switch__input"
          id={id}
          name={name}
          type="checkbox"
          role="switch"
          value={value}
          defaultChecked={Boolean(checked)}
          disabled={Boolean(disabled)}
          required={Boolean(required)}
          aria-describedby={describedBy || undefined}
          aria-invalid={invalid ? "true" : undefined}
        />
        <span className="bb-switch__track" aria-hidden="true">
          <span className="bb-switch__thumb" />
        </span>
        <span className="bb-switch__text">{label}</span>
      </label>
    </div>
  );
}
