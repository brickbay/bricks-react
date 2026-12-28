import { useState } from "react";
import type { MouseEvent as ReactMouseEvent, ReactElement } from "react";
import { Breadcrumb } from "../../../packages/breadcrumb/index.ts";
import { DropdownMenu, DROPDOWN_ALIGNS } from "../../../packages/dropdown-menu/index.ts";
import type { DropdownAlign, DropdownMenuItem } from "../../../packages/dropdown-menu/index.ts";
import { Pagination } from "../../../packages/pagination/index.ts";
import { SkipLink } from "../../../packages/skip-link/index.ts";
import { Tabs, TABS_ACTIVATIONS, TABS_ORIENTATIONS } from "../../../packages/tabs/index.ts";
import type {
  TabItem,
  TabsActivation,
  TabsOrientation,
} from "../../../packages/tabs/index.ts";
import type { Demo, DemoProps } from "../types.ts";
import { enumOptions } from "../types.ts";
import {
  bool,
  importBrick,
  itemBool,
  itemStr,
  jsx,
  jsxList,
  list,
  num,
  optAttr,
  q,
  sel,
  snippet,
  str,
  text,
  x,
} from "../values.ts";

// ----------------------------------------------------------------------- tabs

function TabsDemo({ values }: DemoProps): ReactElement {
  const items: TabItem[] = list(values, "items").map((item, index) => ({
    id: `tab-${index + 1}`,
    label: itemStr(item, "label").trim() === "" ? `Tab ${index + 1}` : itemStr(item, "label"),
    content: <p>{itemStr(item, "content")}</p>,
    disabled: itemBool(item, "disabled"),
  }));
  return (
    <Tabs
      id="demo-tabs"
      items={items.length > 0 ? items : [{ id: "tab-1", label: "Tab 1", content: <p>Tab content.</p> }]}
      activation={sel<TabsActivation>(values, "activation", "automatic")}
      orientation={sel<TabsOrientation>(values, "orientation", "horizontal")}
    />
  );
}

const tabs: Demo = {
  id: "tabs",
  title: "Tabs",
  family: "navigation",
  description:
    "Tabbed panels powered by useTabs over the bricks-js tabs controller: Arrow/Home/End navigation, automatic or manual activation, and horizontal or vertical orientation.",
  defaults: {
    activation: "",
    orientation: "",
    items: [
      { label: "Account", content: "Manage your account profile and sign-in methods.", disabled: false },
      { label: "Billing", content: "Invoices, payment methods, and plan changes.", disabled: false },
      { label: "Team", content: "Invite teammates and manage their roles.", disabled: false },
    ],
  },
  controls: [
    { kind: "select", prop: "activation", label: "Activation", options: enumOptions(TABS_ACTIVATIONS) },
    { kind: "select", prop: "orientation", label: "Orientation", options: enumOptions(TABS_ORIENTATIONS) },
    {
      kind: "items",
      prop: "items",
      label: "tabs",
      min: 1,
      max: 5,
      addLabel: "Add tab",
      itemLabel: "tab",
      fields: [
        { prop: "label", label: "Label", kind: "text" },
        { prop: "content", label: "Panel content", kind: "text" },
        { prop: "disabled", label: "disabled", kind: "boolean" },
      ],
      create: () => ({ label: "New tab", content: "New tab content.", disabled: false }),
    },
  ],
  props: [
    { name: "id", type: "string", description: "Base id for the tab/panel ids ({id}-tab-{item} / {id}-panel-{item}). Valid HTML id." },
    { name: "items", type: "readonly TabItem[]", description: "Non-empty list of { id, label, content, disabled? }. Ids must be unique valid HTML ids." },
    { name: "selected", type: "string", default: "undefined", description: "Controlled selected tab id." },
    { name: "defaultSelected", type: "string", default: "first item", description: "Initially selected tab id (uncontrolled)." },
    { name: "onSelectedChange", type: "(id: string) => void", default: "undefined", description: "Called with the newly selected tab id." },
    { name: "activation", type: '"automatic" | "manual"', default: '"automatic"', description: "Whether arrow keys select immediately or only move focus (TABS_ACTIVATIONS)." },
    { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Arrow key axis and aria-orientation (TABS_ORIENTATIONS)." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: TabsDemo,
  note: "Uncontrolled by default (defaultSelected / internal controller). Pass selected + onSelectedChange to control the active tab from React state.",
  code: (v) => {
    const items = list(v, "items");
    const entries = (items.length > 0 ? items : [{ label: "Tab 1", content: "Tab content." }]).map(
      (item, index) =>
        `{ id: "tab-${index + 1}", label: ${q(itemStr(item, "label") || `Tab ${index + 1}`)}, content: <p>${itemStr(item, "content")}</p>${itemBool(item, "disabled") ? ", disabled: true" : ""} }`,
    );
    return snippet(
      [importBrick("Tabs", "tabs")],
      jsx("Tabs", [
        ["id", q("settings")],
        ["items", jsxList(entries)],
        ["activation", optAttr(v, "activation")],
        ["orientation", optAttr(v, "orientation")],
      ]),
    );
  },
};

// ------------------------------------------------------------------ breadcrumb

function BreadcrumbDemo({ values }: DemoProps): ReactElement {
  const items = list(values, "items").map((item, index) => {
    const href = itemStr(item, "href").trim();
    const label = itemStr(item, "label").trim() === "" ? `Page ${index + 1}` : itemStr(item, "label");
    return href === "" ? { label } : { label, href };
  });
  return (
    <Breadcrumb
      items={items.length > 0 ? items : [{ label: "Home", href: "/" }]}
      ariaLabel={text(values, "ariaLabel", "Breadcrumb")}
    />
  );
}

const breadcrumb: Demo = {
  id: "breadcrumb",
  title: "Breadcrumb",
  family: "navigation",
  description:
    "Hierarchical trail of links in a labelled nav. Linked ancestors render as anchors; items without href render as text, and the last item gets aria-current=\"page\".",
  defaults: {
    ariaLabel: "",
    items: [
      { label: "Home", href: "#" },
      { label: "Projects", href: "#" },
      { label: "Bricks", href: "" },
    ],
  },
  controls: [
    { kind: "text", prop: "ariaLabel", label: "ariaLabel", placeholder: "(Breadcrumb)" },
    {
      kind: "items",
      prop: "items",
      label: "items",
      min: 1,
      max: 6,
      addLabel: "Add crumb",
      itemLabel: "crumb",
      fields: [
        { prop: "label", label: "Label", kind: "text" },
        { prop: "href", label: "href (empty = text)", kind: "text" },
      ],
      create: () => ({ label: "New page", href: "#" }),
    },
  ],
  props: [
    { name: "items", type: "BreadcrumbItem[]", description: "Non-empty list of { label: string; href?: string }. href must be a safe non-empty string when set." },
    { name: "ariaLabel", type: "string", default: '"Breadcrumb"', description: "Accessible name for the nav element. Must be non-empty." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: BreadcrumbDemo,
  code: (v) => {
    const items = list(v, "items");
    const entries = (items.length > 0 ? items : [{ label: "Home", href: "#" }]).map((item) => {
      const href = itemStr(item, "href").trim();
      const label = itemStr(item, "label") || "Page";
      return href === "" ? `{ label: ${q(label)} }` : `{ label: ${q(label)}, href: ${q(href)} }`;
    });
    return snippet(
      [importBrick("Breadcrumb", "breadcrumb")],
      jsx("Breadcrumb", [
        ["items", jsxList(entries)],
        ["ariaLabel", optAttr(v, "ariaLabel")],
      ]),
    );
  },
};

// ------------------------------------------------------------------ pagination

function PaginationDemo({ values }: DemoProps): ReactElement {
  const total = Math.max(1, Math.round(num(values, "total", 10)));
  const current = Math.min(Math.max(1, Math.round(num(values, "current", 3))), total);
  const siblingCount = Math.min(3, Math.max(0, Math.round(num(values, "siblingCount", 1))));
  const links = bool(values, "links");
  const stop = (event: ReactMouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("a")) event.preventDefault();
  };
  return (
    <div onClick={stop}>
      <Pagination
        current={current}
        total={total}
        siblingCount={siblingCount}
        ariaLabel={text(values, "ariaLabel", "Pagination")}
        hrefFor={links ? (page) => `?page=${page}` : undefined}
      />
    </div>
  );
}

const pagination: Demo = {
  id: "pagination",
  title: "Pagination",
  family: "navigation",
  description:
    "Windowed page navigator with Previous/Next edges, ellipsis gaps, and either data-page buttons or href links when hrefFor is provided. paginationWindow(current, total, siblingCount) is exported for custom rendering.",
  defaults: { current: 3, total: 10, siblingCount: 1, ariaLabel: "", links: false },
  controls: [
    { kind: "number", prop: "current", label: "current", min: 1, max: 20 },
    { kind: "number", prop: "total", label: "total", min: 1, max: 20 },
    { kind: "number", prop: "siblingCount", label: "siblingCount (0-3)", min: 0, max: 3 },
    { kind: "text", prop: "ariaLabel", label: "ariaLabel", placeholder: "(Pagination)" },
    { kind: "boolean", prop: "links", label: "hrefFor links (demo links are inert)" },
  ],
  props: [
    { name: "current", type: "number", description: "Current page; integer between 1 and total." },
    { name: "total", type: "number", description: "Total pages; positive integer." },
    { name: "hrefFor", type: "(page: number) => string", default: "undefined", description: "Render page controls as links with this href; omitted renders data-page buttons." },
    { name: "siblingCount", type: "number", default: "1", description: "Pages shown either side of current, integer 0-3." },
    { name: "ariaLabel", type: "string", default: '"Pagination"', description: "Accessible name for the nav element." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: PaginationDemo,
  note: "Without hrefFor the page controls are buttons with data-page attributes for client-side routers; with hrefFor they are real anchors (the demo suppresses navigation).",
  code: (v) => {
    const total = Math.max(1, Math.round(num(v, "total", 10)));
    const current = Math.min(Math.max(1, Math.round(num(v, "current", 3))), total);
    const siblings = Math.min(3, Math.max(0, Math.round(num(v, "siblingCount", 1))));
    return snippet(
      [importBrick("Pagination", "pagination")],
      jsx("Pagination", [
        ["current", x(String(current))],
        ["total", x(String(total))],
        ["hrefFor", bool(v, "links") ? x("(page) => `/items?page=${page}`") : false],
        ["siblingCount", siblings === 1 ? false : x(String(siblings))],
        ["ariaLabel", optAttr(v, "ariaLabel")],
      ]),
    );
  },
};

// --------------------------------------------------------------- dropdown-menu

function DropdownMenuDemo({ values }: DemoProps): ReactElement {
  const [selected, setSelected] = useState<string | null>(null);
  const items: DropdownMenuItem[] = list(values, "items").map((item, index) => ({
    id: `item-${index + 1}`,
    label: itemStr(item, "label").trim() === "" ? `Item ${index + 1}` : itemStr(item, "label"),
    disabled: itemBool(item, "disabled"),
    danger: itemBool(item, "danger"),
    separatorBefore: itemBool(item, "separatorBefore"),
  }));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <DropdownMenu
        id="demo-dropdown"
        trigger={text(values, "trigger", "Actions")}
        items={items.length > 0 ? items : [{ id: "item-1", label: "Item 1" }]}
        align={sel<DropdownAlign>(values, "align", "start")}
        onSelect={(id) => setSelected(id)}
      />
      <p className="preview-result" role="status">
        {selected === null
          ? "No item selected yet — open the menu and pick one."
          : `onSelect fired with "${selected}".`}
      </p>
    </div>
  );
}

const dropdownMenu: Demo = {
  id: "dropdown-menu",
  title: "DropdownMenu",
  family: "navigation",
  description:
    "Action menu with a trigger button, roving focus, Arrow/Home/End/Escape handling, disabled and danger items, separators, and outside-click dismissal — wired through useMenu to the bricks-js menu controller.",
  defaults: {
    trigger: "Actions",
    align: "",
    items: [
      { label: "Edit", disabled: false, danger: false, separatorBefore: false },
      { label: "Duplicate", disabled: false, danger: false, separatorBefore: false },
      { label: "Archive", disabled: true, danger: false, separatorBefore: true },
      { label: "Delete", disabled: false, danger: true, separatorBefore: false },
    ],
  },
  controls: [
    { kind: "text", prop: "trigger", label: "Trigger label" },
    { kind: "select", prop: "align", label: "Align", options: enumOptions(DROPDOWN_ALIGNS) },
    {
      kind: "items",
      prop: "items",
      label: "items",
      min: 1,
      max: 8,
      addLabel: "Add item",
      fields: [
        { prop: "label", label: "Label", kind: "text" },
        { prop: "disabled", label: "disabled", kind: "boolean" },
        { prop: "danger", label: "danger", kind: "boolean" },
        { prop: "separatorBefore", label: "separator before", kind: "boolean" },
      ],
      create: () => ({ label: "New item", disabled: false, danger: false, separatorBefore: false }),
    },
  ],
  props: [
    { name: "id", type: "string", description: "Base id for trigger/menu/item ids ({id}-trigger, {id}-menu, {id}-item-{item}). Valid HTML id." },
    { name: "trigger", type: "string", description: "Trigger button label. Must be non-empty." },
    { name: "items", type: "readonly DropdownMenuItem[]", description: "Non-empty list of { id, label, disabled?, danger?, separatorBefore? }." },
    { name: "open", type: "boolean", default: "undefined", description: "Controlled open state." },
    { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state (uncontrolled)." },
    { name: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Called when the menu opens or closes." },
    { name: "onSelect", type: "(id: string) => void", default: "undefined", description: "Called with the selected item id when an item is activated." },
    { name: "align", type: '"start" | "end"', default: '"start"', description: "Menu alignment relative to the trigger (DROPDOWN_ALIGNS)." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: DropdownMenuDemo,
  note: "Uncontrolled open state by default; pass open + onOpenChange to control it. onSelect reports the chosen item id (see the status line under the preview).",
  code: (v) => {
    const items = list(v, "items");
    const entries = (items.length > 0 ? items : [{ label: "Item 1" }]).map((item, index) => {
      const parts = [`id: "item-${index + 1}"`, `label: ${q(itemStr(item, "label") || `Item ${index + 1}`)}`];
      if (itemBool(item, "disabled")) parts.push("disabled: true");
      if (itemBool(item, "danger")) parts.push("danger: true");
      if (itemBool(item, "separatorBefore")) parts.push("separatorBefore: true");
      return `{ ${parts.join(", ")} }`;
    });
    return snippet(
      [importBrick("DropdownMenu", "dropdown-menu")],
      jsx("DropdownMenu", [
        ["id", q("row-actions")],
        ["trigger", q(text(v, "trigger", "Actions"))],
        ["items", jsxList(entries)],
        ["align", optAttr(v, "align")],
        ["onSelect", x("(id) => console.log(id)")],
      ]),
    );
  },
};

// ------------------------------------------------------------------ skip-link

function SkipLinkDemo({ values }: DemoProps): ReactElement {
  return (
    <>
      <SkipLink target={text(values, "target", "#main")} label={text(values, "label", "Skip to content")} />
      <p className="preview-hint">
        The skip link is visually hidden until focused: click inside this preview and press Tab (or
        Tab from the address bar) to reveal it.
      </p>
    </>
  );
}

const skipLink: Demo = {
  id: "skip-link",
  title: "SkipLink",
  family: "navigation",
  description:
    "Keyboard skip-to-content link that stays off-screen until it receives focus, then points at the main content target.",
  defaults: { target: "#main", label: "Skip to content" },
  controls: [
    {
      kind: "select",
      prop: "target",
      label: "Target",
      options: [
        { value: "#main", label: "#main" },
        { value: "#content", label: "#content" },
        { value: "#docs-main", label: "#docs-main" },
      ],
    },
    { kind: "text", prop: "label", label: "Label" },
  ],
  props: [
    { name: "target", type: "string", default: '"#main"', description: "Id selector like \"#main\" (must start with #)." },
    { name: "label", type: "string", default: '"Skip to content"', description: "Link text. Must be non-empty." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: SkipLinkDemo,
  code: (v) =>
    snippet(
      [importBrick("SkipLink", "skip-link")],
      jsx("SkipLink", [
        ["target", text(v, "target", "#main") === "#main" ? false : q(text(v, "target", "#main"))],
        ["label", str(v, "label").trim() === "" ? false : q(str(v, "label"))],
      ]),
    ),
};

export const NAVIGATION_DEMOS: readonly Demo[] = [
  tabs,
  breadcrumb,
  pagination,
  dropdownMenu,
  skipLink,
];
