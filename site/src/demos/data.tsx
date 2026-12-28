import type { ReactElement } from "react";
import { Accordion } from "../../../packages/accordion/index.ts";
import type { AccordionItem } from "../../../packages/accordion/index.ts";
import { DescriptionList } from "../../../packages/description-list/index.ts";
import { List } from "../../../packages/list/index.ts";
import { Table } from "../../../packages/table/index.ts";
import type { TableColumn } from "../../../packages/table/index.ts";
import type { Demo, DemoProps } from "../types.ts";
import {
  bool,
  boolAttr,
  importBrick,
  itemBool,
  itemStr,
  jsx,
  jsxList,
  list,
  q,
  snippet,
  str,
  x,
} from "../values.ts";

// ------------------------------------------------------------------- accordion

function AccordionDemo({ values }: DemoProps): ReactElement {
  const items: AccordionItem[] = list(values, "items").map((item, index) => ({
    id: `section-${index + 1}`,
    label: itemStr(item, "label").trim() === "" ? `Section ${index + 1}` : itemStr(item, "label"),
    content: <p>{itemStr(item, "content")}</p>,
    disabled: itemBool(item, "disabled"),
  }));
  return (
    <Accordion
      id="demo-accordion"
      items={items.length > 0 ? items : [{ id: "section-1", label: "Section 1", content: <p>Content.</p> }]}
      multiple={bool(values, "multiple")}
      collapsible={bool(values, "collapsible")}
    />
  );
}

const accordion: Demo = {
  id: "accordion",
  title: "Accordion",
  family: "data",
  description:
    "Expandable sections wired through useAccordion to the bricks-js accordion controller: single or multiple open panels, collapsible control, and Arrow/Home/End keyboard navigation between triggers.",
  defaults: {
    multiple: false,
    collapsible: true,
    items: [
      { label: "Shipping", content: "Orders ship within two business days.", disabled: false },
      { label: "Returns", content: "Return any item within 30 days.", disabled: false },
      { label: "Warranty", content: "Two-year limited warranty on every order.", disabled: false },
    ],
  },
  controls: [
    { kind: "boolean", prop: "multiple", label: "multiple (allow several open)" },
    { kind: "boolean", prop: "collapsible", label: "collapsible (allow closing all)" },
    {
      kind: "items",
      prop: "items",
      label: "items",
      min: 1,
      max: 6,
      addLabel: "Add section",
      itemLabel: "section",
      fields: [
        { prop: "label", label: "Label", kind: "text" },
        { prop: "content", label: "Panel content", kind: "text" },
        { prop: "disabled", label: "disabled", kind: "boolean" },
      ],
      create: () => ({ label: "New section", content: "Section content.", disabled: false }),
    },
  ],
  props: [
    { name: "id", type: "string", description: "Base id for trigger/panel ids ({id}-trigger-{item} / {id}-panel-{item}). Valid HTML id." },
    { name: "items", type: "readonly AccordionItem[]", description: "Non-empty list of { id, label, content, disabled? }. Ids must be unique valid HTML ids." },
    { name: "open", type: "readonly string[]", default: "undefined", description: "Controlled list of open item ids." },
    { name: "defaultOpen", type: "readonly string[]", default: "[]", description: "Initially open item ids (uncontrolled)." },
    { name: "onOpenChange", type: "(open: string[]) => void", default: "undefined", description: "Called with the next list of open item ids." },
    { name: "multiple", type: "boolean", default: "false", description: "Allow more than one panel open at once (data-bb-multiple)." },
    { name: "collapsible", type: "boolean", default: "true", description: "Allow closing the last open panel (data-bb-collapsible)." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: AccordionDemo,
  note: "Uncontrolled by default (defaultOpen / internal controller). Pass open + onOpenChange to control which panels are open.",
  code: (v) => {
    const items = list(v, "items");
    const entries = (items.length > 0 ? items : [{ label: "Section 1", content: "Content." }]).map(
      (item, index) =>
        `{ id: "section-${index + 1}", label: ${q(itemStr(item, "label") || `Section ${index + 1}`)}, content: <p>${itemStr(item, "content")}</p>${itemBool(item, "disabled") ? ", disabled: true" : ""} }`,
    );
    return snippet(
      [importBrick("Accordion", "accordion")],
      jsx("Accordion", [
        ["id", q("faq")],
        ["items", jsxList(entries)],
        ["multiple", boolAttr(v, "multiple")],
        ["collapsible", bool(v, "collapsible") ? false : "{false}"],
      ]),
    );
  },
};

// ------------------------------------------------------------------------ list

function ListDemo({ values }: DemoProps): ReactElement {
  const items = list(values, "items")
    .map((item) => itemStr(item, "text").trim())
    .filter((item) => item !== "");
  return (
    <List
      items={items}
      ordered={bool(values, "ordered")}
      empty={str(values, "empty")}
    />
  );
}

const listDemo: Demo = {
  id: "list",
  title: "List",
  family: "data",
  description:
    "Bulleted or numbered list of short strings with an empty-state message when there is nothing to show.",
  defaults: {
    ordered: false,
    empty: "No items",
    items: [
      { text: "Design tokens" },
      { text: "Base reset" },
      { text: "36 component stylesheets" },
    ],
  },
  controls: [
    { kind: "boolean", prop: "ordered", label: "ordered (ol)" },
    { kind: "text", prop: "empty", label: "empty message" },
    {
      kind: "items",
      prop: "items",
      label: "items",
      min: 0,
      max: 10,
      addLabel: "Add item",
      fields: [{ prop: "text", label: "Item text", kind: "text" }],
      create: () => ({ text: "New item" }),
    },
  ],
  props: [
    { name: "items", type: "Array<string | number>", description: "List entries; an empty array renders the empty message instead." },
    { name: "ordered", type: "boolean", default: "false", description: "Render an ordered (ol) list instead of ul." },
    { name: "empty", type: "string", default: '"No items"', description: "Message shown when items is empty." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: ListDemo,
  code: (v) => {
    const items = list(v, "items")
      .map((item) => itemStr(item, "text"))
      .filter((item) => item.trim() !== "");
    return snippet(
      [importBrick("List", "list")],
      jsx("List", [
        ["items", items.length === 0 ? x("[]") : jsxList(items.map((item) => q(item)))],
        ["ordered", boolAttr(v, "ordered")],
        ["empty", str(v, "empty") === "No items" ? false : q(str(v, "empty"))],
      ]),
    );
  },
};

// ------------------------------------------------------------ description-list

function DescriptionListDemo({ values }: DemoProps): ReactElement {
  const items = list(values, "items")
    .map((item, index) => ({
      term: itemStr(item, "term").trim() === "" ? `Term ${index + 1}` : itemStr(item, "term"),
      description: itemStr(item, "description"),
    }))
    .filter((item) => item.term !== "");
  return (
    <DescriptionList
      items={items.length > 0 ? items : [{ term: "Term", description: "Description" }]}
    />
  );
}

const descriptionList: Demo = {
  id: "description-list",
  title: "DescriptionList",
  family: "data",
  description:
    "Definition list of term/description pairs for detail views and settings summaries, wrapped in a .bb-description-list with per-item wrappers for styling.",
  defaults: {
    items: [
      { term: "Plan", description: "Team" },
      { term: "Seats", description: "12 of 20 used" },
      { term: "Renews", description: "March 14, 2027" },
    ],
  },
  controls: [
    {
      kind: "items",
      prop: "items",
      label: "items",
      min: 1,
      max: 8,
      addLabel: "Add row",
      itemLabel: "row",
      fields: [
        { prop: "term", label: "Term", kind: "text" },
        { prop: "description", label: "Description", kind: "text" },
      ],
      create: () => ({ term: "New term", description: "New description" }),
    },
  ],
  props: [
    { name: "items", type: "DescriptionItem[]", description: "Non-empty list of { term: string; description: string }. Terms must be non-empty." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: DescriptionListDemo,
  code: (v) => {
    const items = list(v, "items");
    const entries = (items.length > 0 ? items : [{ term: "Term", description: "Description" }]).map(
      (item) =>
        `{ term: ${q(itemStr(item, "term") || "Term")}, description: ${q(itemStr(item, "description"))} }`,
    );
    return snippet(
      [importBrick("DescriptionList", "description-list")],
      jsx("DescriptionList", [["items", jsxList(entries)]]),
    );
  },
};

// ----------------------------------------------------------------------- table

const TABLE_COLUMNS: TableColumn[] = [
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "commits", label: "Commits", numeric: true },
];

function TableDemo({ values }: DemoProps): ReactElement {
  const rows = list(values, "items").map((item) => {
    const commits = Number(itemStr(item, "commits", "0"));
    return {
      name: itemStr(item, "name"),
      role: itemStr(item, "role"),
      commits: Number.isFinite(commits) ? commits : 0,
    };
  });
  const caption = str(values, "caption").trim();
  return (
    <Table
      caption={caption === "" ? undefined : caption}
      columns={TABLE_COLUMNS}
      rows={rows}
      empty={str(values, "empty")}
    />
  );
}

const table: Demo = {
  id: "table",
  title: "Table",
  family: "data",
  description:
    "Row data in a keyboard-accessible scrollable region with column alignment, an optional caption, and an empty row. Columns can supply a custom render function.",
  defaults: {
    caption: "Contributors",
    empty: "No data",
    items: [
      { name: "Ada Lovelace", role: "Maintainer", commits: "128" },
      { name: "Grace Hopper", role: "Reviewer", commits: "64" },
      { name: "Alan Turing", role: "Contributor", commits: "32" },
    ],
  },
  controls: [
    { kind: "text", prop: "caption", label: "caption", placeholder: "(optional)" },
    { kind: "text", prop: "empty", label: "empty message" },
    {
      kind: "items",
      prop: "items",
      label: "rows",
      min: 0,
      max: 8,
      addLabel: "Add row",
      itemLabel: "row",
      fields: [
        { prop: "name", label: "name", kind: "text" },
        { prop: "role", label: "role", kind: "text" },
        { prop: "commits", label: "commits (number)", kind: "text" },
      ],
      create: () => ({ name: "New contributor", role: "Contributor", commits: "0" }),
    },
  ],
  props: [
    { name: "caption", type: "string", default: "undefined", description: "Optional table caption; also used as the scroll region's aria-label." },
    { name: "columns", type: "TableColumn[]", description: "Non-empty list of { key, label, numeric?, render? }." },
    { name: "rows", type: "TableRow[]", description: "Array of row records keyed by column key." },
    { name: "empty", type: "string", default: '"No data"', description: "Message shown in a full-width cell when rows is empty." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the .bb-table-wrap region." },
  ],
  component: TableDemo,
  code: (v) => {
    const rows = list(v, "items").map(
      (item) =>
        `{ name: ${q(itemStr(item, "name"))}, role: ${q(itemStr(item, "role"))}, commits: ${Number(itemStr(item, "commits", "0")) || 0} }`,
    );
    return snippet(
      [importBrick("Table", "table")],
      jsx("Table", [
        ["caption", str(v, "caption").trim() === "" ? false : q(str(v, "caption"))],
        [
          "columns",
          jsxList([
            '{ key: "name", label: "Name" }',
            '{ key: "role", label: "Role" }',
            '{ key: "commits", label: "Commits", numeric: true }',
          ]),
        ],
        ["rows", rows.length === 0 ? x("[]") : jsxList(rows)],
        ["empty", str(v, "empty") === "No data" ? false : q(str(v, "empty"))],
      ]),
    );
  },
};

export const DATA_DEMOS: readonly Demo[] = [accordion, listDemo, descriptionList, table];
