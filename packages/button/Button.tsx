import type { ReactElement } from "react";

export const BUTTON_VARIANTS = ["default", "primary", "danger", "ghost"] as const;
export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];

export const BUTTON_SIZES = ["sm", "md", "lg"] as const;
export type ButtonSize = (typeof BUTTON_SIZES)[number];

export const BUTTON_TYPES = ["button", "submit", "reset"] as const;
export type ButtonType = (typeof BUTTON_TYPES)[number];

export interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: ButtonType;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Button({
  label,
  variant = "default",
  size = "md",
  type = "button",
  disabled = false,
  loading = false,
  ariaLabel,
  className = "",
}: ButtonProps): ReactElement {
  if (typeof label !== "string" || label.trim() === "") {
    throw new TypeError("button: label must be a non-empty string");
  }
  if (!BUTTON_VARIANTS.includes(variant)) {
    throw new RangeError(`button: unknown variant "${variant}"`);
  }
  if (!BUTTON_SIZES.includes(size)) {
    throw new RangeError(`button: unknown size "${size}"`);
  }
  if (!BUTTON_TYPES.includes(type)) {
    throw new RangeError(`button: unknown type "${type}"`);
  }
  const isDisabled = Boolean(disabled || loading);
  return (
    <button
      className={cx("bb-button", `bb-button--${variant}`, `bb-button--${size}`, className)}
      type={type}
      disabled={isDisabled}
      aria-busy={loading ? "true" : undefined}
      aria-label={ariaLabel}
    >
      {loading ? <span className="bb-button__spinner" aria-hidden="true" /> : null}
      <span className="bb-button__label">{label}</span>
    </button>
  );
}
