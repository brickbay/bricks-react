import type { ReactElement } from "react";

export const AVATAR_SIZES = ["sm", "md", "lg"] as const;
export type AvatarSize = (typeof AVATAR_SIZES)[number];

export const AVATAR_STATUSES = ["online", "offline", "busy", "away"] as const;
export type AvatarStatus = (typeof AVATAR_STATUSES)[number];

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  status?: AvatarStatus;
  className?: string;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

export function Avatar({
  src,
  alt,
  name,
  size = "md",
  status,
  className = "",
}: AvatarProps): ReactElement {
  if (!AVATAR_SIZES.includes(size)) {
    throw new RangeError(`avatar: unknown size "${size}"`);
  }
  if (status !== undefined && !AVATAR_STATUSES.includes(status)) {
    throw new RangeError(`avatar: unknown status "${status}"`);
  }
  if (src !== undefined && (typeof src !== "string" || src.trim() === "")) {
    throw new TypeError("avatar: src must be a non-empty string when provided");
  }
  if (src !== undefined && (typeof alt !== "string" || alt.trim() === "")) {
    throw new TypeError("avatar: alt is required and must be a non-empty string when src is set");
  }
  if (src === undefined && (typeof name !== "string" || name.trim() === "") && (typeof alt !== "string" || alt.trim() === "")) {
    throw new TypeError("avatar: name or alt is required for an accessible name");
  }
  return (
    <span
      className={cx("bb-avatar", `bb-avatar--${size}`, className)}
      data-bb-status={status}
    >
      {src ? (
        <img className="bb-avatar__image" src={src} alt={alt ?? ""} />
      ) : (
        <span className="bb-avatar__fallback" role="img" aria-label={name ?? alt}>
          {initials(name ?? "")}
        </span>
      )}
      {status ? (
        <span
          className={cx("bb-avatar__status", `bb-avatar__status--${status}`)}
          aria-label={status}
        />
      ) : null}
    </span>
  );
}
