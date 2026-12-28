import type { ReactElement } from "react";
import { Icon } from "../../icons/index.tsx";

export const ICON_BUTTON_VARIANTS = ["default", "primary", "danger", "ghost"] as const;
export type IconButtonVariant = (typeof ICON_BUTTON_VARIANTS)[number];

export const ICON_BUTTON_SIZES = ["sm", "md", "lg"] as const;
export type IconButtonSize = (typeof ICON_BUTTON_SIZES)[number];

export const ICON_BUTTON_TYPES = ["button", "submit", "reset"] as const;
export type IconButtonType = (typeof ICON_BUTTON_TYPES)[number];

const ICON_SIZE: Record<IconButtonSize, number> = { sm: 14, md: 16, lg: 20 };

export interface IconButtonProps {
  icon: string;
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  type?: IconButtonType;
  disabled?: boolean;
  loading?: boolean;
  pressed?: boolean;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function IconButton({
  icon: iconName,
  label,
  variant = "default",
  size = "md",
  type = "button",
  disabled = false,
  loading = false,
  pressed,
  className = "",
}: IconButtonProps): ReactElement {
  if (typeof label !== "string" || label.trim() === "") {
    throw new TypeError("icon-button: label must be a non-empty string");
  }
  if (typeof iconName !== "string" || iconName.trim() === "") {
    throw new TypeError("icon-button: icon must be a non-empty string");
  }
  if (!ICON_BUTTON_VARIANTS.includes(variant)) {
    throw new RangeError(`icon-button: unknown variant "${variant}"`);
  }
  if (!ICON_BUTTON_SIZES.includes(size)) {
    throw new RangeError(`icon-button: unknown size "${size}"`);
  }
  if (!ICON_BUTTON_TYPES.includes(type)) {
    throw new RangeError(`icon-button: unknown type "${type}"`);
  }
  if (pressed !== undefined && typeof pressed !== "boolean") {
    throw new TypeError("icon-button: pressed must be a boolean");
  }
  const isDisabled = Boolean(disabled || loading);
  return (
    <button
      className={cx(
        "bb-icon-button",
        `bb-icon-button--${variant}`,
        `bb-icon-button--${size}`,
        className,
      )}
      type={type}
      disabled={isDisabled}
      aria-label={label}
      aria-busy={loading ? "true" : undefined}
      aria-pressed={typeof pressed === "boolean" ? pressed : undefined}
    >
      {loading ? (
        <span className="bb-icon-button__spinner" aria-hidden="true" />
      ) : (
        <Icon name={iconName} size={ICON_SIZE[size]} />
      )}
    </button>
  );
}
