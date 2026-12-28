import type { ReactElement, ReactNode } from "react";
import { useTabs } from "../../hooks/useTabs.ts";
import type { TabsActivation, TabsOrientation } from "@brickbay/bricks-js-tabs";

export const TABS_ACTIVATIONS = ["automatic", "manual"] as const;
export type { TabsActivation };

export const TABS_ORIENTATIONS = ["horizontal", "vertical"] as const;
export type { TabsOrientation };

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  id: string;
  items: readonly TabItem[];
  selected?: string;
  defaultSelected?: string;
  onSelectedChange?: (id: string) => void;
  activation?: TabsActivation;
  orientation?: TabsOrientation;
  className?: string;
}

const ID_PATTERN = /^[A-Za-z][A-Za-z0-9_-]*$/;

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts
    .filter((part): part is string => typeof part === "string" && part.length > 0)
    .join(" ");
}

export function Tabs({
  id,
  items,
  selected,
  defaultSelected,
  onSelectedChange,
  activation = "automatic",
  orientation = "horizontal",
  className = "",
}: TabsProps): ReactElement {
  if (typeof id !== "string" || !ID_PATTERN.test(id)) {
    throw new TypeError("tabs: id must be a non-empty valid HTML id");
  }
  if (!Array.isArray(items) || items.length === 0) {
    throw new TypeError("tabs: items must be a non-empty array");
  }
  if (!TABS_ACTIVATIONS.includes(activation)) {
    throw new RangeError(`tabs: unknown activation "${activation}"`);
  }
  if (!TABS_ORIENTATIONS.includes(orientation)) {
    throw new RangeError(`tabs: unknown orientation "${orientation}"`);
  }
  const seen = new Set<string>();
  for (const item of items) {
    if (!item || typeof item.id !== "string" || !ID_PATTERN.test(item.id)) {
      throw new TypeError("tabs: each item needs a valid HTML id");
    }
    if (seen.has(item.id)) {
      throw new TypeError(`tabs: duplicate item id "${item.id}"`);
    }
    seen.add(item.id);
    if (typeof item.label !== "string" || item.label.trim() === "") {
      throw new TypeError("tabs: each item needs a non-empty label string");
    }
  }

  const itemIds = items.map((item) => item.id);
  const disabledIds = items.filter((item) => item.disabled).map((item) => item.id);
  const tabs = useTabs({
    id,
    items: itemIds,
    disabled: disabledIds,
    selected,
    defaultSelected,
    activation,
    orientation,
    onChange: onSelectedChange,
  });
  const rootProps = tabs.getRootProps();
  const listProps = tabs.getListProps();

  return (
    <div {...rootProps} className={cx(rootProps.className, className)}>
      <div {...listProps}>
        {items.map((item) => (
          <button key={item.id} {...tabs.getTabProps(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div key={item.id} {...tabs.getPanelProps(item.id)}>
          {item.content}
        </div>
      ))}
    </div>
  );
}
