import type { ReactElement, ReactNode } from "react";
import { useAccordion } from "../../hooks/useAccordion.ts";

export interface AccordionItem {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  id: string;
  items: readonly AccordionItem[];
  open?: readonly string[];
  defaultOpen?: readonly string[];
  onOpenChange?: (open: string[]) => void;
  multiple?: boolean;
  collapsible?: boolean;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Accordion({
  id,
  items,
  open,
  defaultOpen,
  onOpenChange,
  multiple = false,
  collapsible = true,
  className = "",
}: AccordionProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("accordion: id must be a non-empty valid HTML id");
  }
  if (!Array.isArray(items) || items.length === 0) {
    throw new TypeError("accordion: items must be a non-empty array");
  }
  const seen = new Set<string>();
  for (const item of items) {
    if (!item || typeof item.id !== "string" || !ID_PATTERN.test(item.id)) {
      throw new TypeError("accordion: each item needs a valid HTML id");
    }
    if (seen.has(item.id)) {
      throw new TypeError(`accordion: duplicate item id "${item.id}"`);
    }
    seen.add(item.id);
    if (typeof item.label !== "string" || item.label.trim() === "") {
      throw new TypeError("accordion: each item needs a non-empty label string");
    }
  }
  for (const openId of open ?? []) {
    if (!seen.has(openId)) {
      throw new RangeError(`accordion: unknown item id "${openId}" in open`);
    }
  }

  const itemIds = items.map((item) => item.id);
  const disabledIds = items.filter((item) => item.disabled).map((item) => item.id);
  const accordion = useAccordion({
    id,
    items: itemIds,
    disabled: disabledIds,
    open,
    defaultOpen,
    multiple,
    collapsible,
    onChange: onOpenChange,
  });
  const rootProps = accordion.getRootProps();

  return (
    <div {...rootProps} className={cx(rootProps.className, className)}>
      {items.map((item) => (
        <div key={item.id} {...accordion.getItemProps(item.id)}>
          <h3 className="bb-accordion__heading">
            <button {...accordion.getTriggerProps(item.id)}>{item.label}</button>
          </h3>
          <div {...accordion.getPanelProps(item.id)}>{item.content}</div>
        </div>
      ))}
    </div>
  );
}
