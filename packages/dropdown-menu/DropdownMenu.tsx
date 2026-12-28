import { Fragment, useEffect, useRef } from "react";
import type { ReactElement } from "react";
import { useMenu } from "../../hooks/useMenu.ts";

export const DROPDOWN_ALIGNS = ["start", "end"] as const;
export type DropdownAlign = (typeof DROPDOWN_ALIGNS)[number];

export interface DropdownMenuItem {
  id: string;
  label: string;
  disabled?: boolean;
  danger?: boolean;
  separatorBefore?: boolean;
}

export interface DropdownMenuProps {
  id: string;
  trigger: string;
  items: readonly DropdownMenuItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSelect?: (id: string) => void;
  align?: DropdownAlign;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function DropdownMenu({
  id,
  trigger,
  items,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  align = "start",
  className = "",
}: DropdownMenuProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("dropdown-menu: id must be a non-empty valid HTML id");
  }
  if (typeof trigger !== "string" || trigger.trim() === "") {
    throw new TypeError("dropdown-menu: trigger must be a non-empty string");
  }
  if (!Array.isArray(items) || items.length === 0) {
    throw new TypeError("dropdown-menu: items must be a non-empty array");
  }
  const seen = new Set<string>();
  for (const item of items) {
    if (!item || typeof item.id !== "string" || !ID_PATTERN.test(item.id)) {
      throw new TypeError("dropdown-menu: each item needs a valid HTML id");
    }
    if (seen.has(item.id)) {
      throw new TypeError(`dropdown-menu: duplicate item id "${item.id}"`);
    }
    seen.add(item.id);
    if (typeof item.label !== "string" || item.label.trim() === "") {
      throw new TypeError("dropdown-menu: each item needs a non-empty label string");
    }
  }
  if (!DROPDOWN_ALIGNS.includes(align)) {
    throw new RangeError(`dropdown-menu: unknown align "${align}"`);
  }
  if (openProp !== undefined && typeof openProp !== "boolean") {
    throw new TypeError("dropdown-menu: open must be a boolean");
  }

  const itemIds = items.map((item) => item.id);
  const disabledIds = items.filter((item) => item.disabled).map((item) => item.id);

  const menu = useMenu({
    id,
    items: itemIds,
    disabled: disabledIds,
    onSelect: (itemId: string) => onSelect?.(itemId),
    onOpenChange: (next: boolean) => onOpenChange?.(next),
    open: openProp,
    defaultOpen,
  });
  const { open, active, close } = menu;

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Focus the active menu item while the menu is open.
  useEffect(() => {
    if (!open || active === null) return;
    const element = globalThis.document?.getElementById(`${id}-item-${active}`);
    if (element && typeof element.focus === "function") element.focus();
  }, [open, active, id]);

  // Return focus to the trigger when the menu closes.
  useEffect(() => {
    if (!open && wasOpen.current) triggerRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    const doc = root?.ownerDocument ?? globalThis.document;
    if (!doc) return;
    const handlePointerDown = (event: Event): void => {
      const target = event.target as Node | null;
      if (root && target && root.contains(target)) return;
      close();
    };
    doc.addEventListener("mousedown", handlePointerDown);
    return () => doc.removeEventListener("mousedown", handlePointerDown);
  }, [open, close]);

  const triggerProps = menu.getTriggerProps();
  const menuProps = menu.getMenuProps();

  return (
    <div ref={rootRef} className={cx("bb-dropdown", className)} id={id} data-bb-dropdown="">
      <button {...triggerProps} ref={triggerRef}>
        {trigger}
      </button>
      <div
        {...menuProps}
        className={cx("bb-dropdown__menu", `bb-dropdown__menu--${align}`)}
      >
        {items.map((item) => (
          <Fragment key={item.id}>
            {item.separatorBefore ? (
              <div className="bb-dropdown__separator" role="separator" />
            ) : null}
            <button
              {...menu.getItemProps(item.id)}
              className={cx("bb-dropdown__item", item.danger && "bb-dropdown__item--danger")}
            >
              {item.label}
            </button>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
