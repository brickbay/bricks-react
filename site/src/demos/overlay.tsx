import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "../../../packages/button/index.ts";
import { Dialog, DIALOG_SIZES } from "../../../packages/dialog/index.ts";
import type { DialogSize } from "../../../packages/dialog/index.ts";
import { Drawer, DRAWER_SIDES } from "../../../packages/drawer/index.ts";
import type { DrawerSide } from "../../../packages/drawer/index.ts";
import { Popover, POPOVER_ALIGNS, POPOVER_SIDES } from "../../../packages/popover/index.ts";
import type { PopoverAlign, PopoverSide } from "../../../packages/popover/index.ts";
import type { Demo, DemoProps } from "../types.ts";
import { Clickable } from "./shared.tsx";
import { enumOptions } from "../types.ts";
import { importBrick, jsx, optAttr, q, sel, snippet, text, x } from "../values.ts";

// ---------------------------------------------------------------------- dialog

function DialogDemo({ values }: DemoProps): ReactElement {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Clickable onAction={() => setOpen(true)}>
        <Button label="Open dialog" variant="primary" />
      </Clickable>
      <Dialog
        id="demo-dialog"
        title={text(values, "title", "Delete project?")}
        size={sel<DialogSize>(values, "size", "md")}
        closeLabel={text(values, "closeLabel", "Close")}
        open={open}
        onOpenChange={setOpen}
        footer={
          <>
            <Clickable onAction={() => setOpen(false)}>
              <Button label={text(values, "closeLabel", "Close")} variant="ghost" />
            </Clickable>
            <Clickable onAction={() => setOpen(false)}>
              <Button label="Delete" variant="danger" />
            </Clickable>
          </>
        }
      >
        <p>{text(values, "body", "This action cannot be undone. It removes every deployment and its logs.")}</p>
      </Dialog>
    </>
  );
}

const dialog: Demo = {
  id: "dialog",
  title: "Dialog",
  family: "overlay",
  description:
    "Modal dialog built on the native dialog element with showModal(): browser focus trapping, Escape to close, and a backdrop. Open state is synced from useOverlay and native close events feed back into onOpenChange.",
  defaults: {
    title: "Delete project?",
    size: "",
    closeLabel: "Close",
    body: "This action cannot be undone. It removes every deployment and its logs.",
  },
  controls: [
    { kind: "text", prop: "title", label: "Title" },
    { kind: "select", prop: "size", label: "Size", options: enumOptions(DIALOG_SIZES) },
    { kind: "text", prop: "closeLabel", label: "Close button label (aria-label)" },
    { kind: "text", prop: "body", label: "Body text" },
  ],
  props: [
    { name: "id", type: "string", description: "Dialog element id (valid HTML id)." },
    { name: "title", type: "string", description: "Dialog heading, wired to aria-labelledby ({id}-title). Must be non-empty." },
    { name: "children", type: "ReactNode", description: "Dialog body content." },
    { name: "footer", type: "ReactNode", default: "undefined", description: "Optional footer actions." },
    { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Dialog width preset (DIALOG_SIZES)." },
    { name: "open", type: "boolean", default: "undefined", description: "Controlled open state. Omit for uncontrolled usage with defaultOpen." },
    { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state when uncontrolled." },
    { name: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Called with the next open state (including native Escape closes)." },
    { name: "closeLabel", type: "string", default: '"Close"', description: "aria-label for the header close button. Must be non-empty." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the dialog element." },
  ],
  component: DialogDemo,
  note: "Controlled in this demo: open + onOpenChange drive the native <dialog>.showModal()/close(). Use defaultOpen instead if you do not need to control it.",
  code: (v) => {
    const element = jsx(
      "Dialog",
      [
        ["id", q("confirm-delete")],
        ["title", q(text(v, "title", "Delete project?"))],
        ["size", optAttr(v, "size")],
        ["closeLabel", text(v, "closeLabel", "Close") === "Close" ? false : q(text(v, "closeLabel", "Close"))],
        ["open", x("open")],
        ["onOpenChange", x("setOpen")],
        ["footer", x('<Button label="Delete" variant="danger" />')],
      ],
      `<p>${text(v, "body", "This action cannot be undone.")}</p>`,
    );
    return [
      'import { useState } from "react";',
      importBrick("Button", "button"),
      importBrick("Dialog", "dialog"),
      "",
      "export function Example() {",
      "  const [open, setOpen] = useState(false);",
      "",
      "  return (",
      "    <>",
      "      {/* ButtonProps is presentational (no onClick), so the demo attaches the click to a wrapper. */}",
      "      <span onClick={() => setOpen(true)}>",
      '        <Button label="Open dialog" variant="primary" />',
      "      </span>",
      `      ${element.split("\n").join("\n      ")}`,
      "    </>",
      "  );",
      "}",
    ].join("\n");
  },
};

// ---------------------------------------------------------------------- drawer

function DrawerDemo({ values }: DemoProps): ReactElement {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Clickable onAction={() => setOpen(true)}>
        <Button label="Open drawer" variant="primary" />
      </Clickable>
      <Drawer
        id="demo-drawer"
        title={text(values, "title", "Filters")}
        side={sel<DrawerSide>(values, "side", "right")}
        closeLabel={text(values, "closeLabel", "Close")}
        open={open}
        onOpenChange={setOpen}
        footer={
          <Clickable onAction={() => setOpen(false)}>
            <Button label="Apply filters" variant="primary" />
          </Clickable>
        }
      >
        <p>{text(values, "body", "Slide-in panel for filters, carts, or secondary navigation.")}</p>
      </Drawer>
    </>
  );
}

const drawer: Demo = {
  id: "drawer",
  title: "Drawer",
  family: "overlay",
  description:
    "Edge-anchored panel (left, right, top, bottom) built on the native dialog element with modal focus trapping and Escape handling, driven by useOverlay.",
  defaults: {
    title: "Filters",
    side: "",
    closeLabel: "Close",
    body: "Slide-in panel for filters, carts, or secondary navigation.",
  },
  controls: [
    { kind: "text", prop: "title", label: "Title" },
    { kind: "select", prop: "side", label: "Side", options: enumOptions(DRAWER_SIDES) },
    { kind: "text", prop: "closeLabel", label: "Close button label (aria-label)" },
    { kind: "text", prop: "body", label: "Body text" },
  ],
  props: [
    { name: "id", type: "string", description: "Dialog element id (valid HTML id)." },
    { name: "title", type: "string", description: "Drawer heading, wired to aria-labelledby ({id}-title). Must be non-empty." },
    { name: "children", type: "ReactNode", description: "Drawer body content." },
    { name: "footer", type: "ReactNode", default: "undefined", description: "Optional footer actions." },
    { name: "side", type: '"left" | "right" | "top" | "bottom"', default: '"right"', description: "Screen edge the drawer slides in from (DRAWER_SIDES)." },
    { name: "open", type: "boolean", default: "undefined", description: "Controlled open state. Omit for uncontrolled usage with defaultOpen." },
    { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state when uncontrolled." },
    { name: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Called with the next open state (including native Escape closes)." },
    { name: "closeLabel", type: "string", default: '"Close"', description: "aria-label for the header close button. Must be non-empty." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the dialog element." },
  ],
  component: DrawerDemo,
  note: "Controlled in this demo: open + onOpenChange drive the native <dialog>.showModal()/close().",
  code: (v) => {
    const element = jsx(
      "Drawer",
      [
        ["id", q("filters-drawer")],
        ["title", q(text(v, "title", "Filters"))],
        ["side", optAttr(v, "side")],
        ["closeLabel", text(v, "closeLabel", "Close") === "Close" ? false : q(text(v, "closeLabel", "Close"))],
        ["open", x("open")],
        ["onOpenChange", x("setOpen")],
        ["footer", x('<Button label="Apply filters" variant="primary" />')],
      ],
      `<p>${text(v, "body", "Slide-in panel for filters, carts, or secondary navigation.")}</p>`,
    );
    return [
      'import { useState } from "react";',
      importBrick("Button", "button"),
      importBrick("Drawer", "drawer"),
      "",
      "export function Example() {",
      "  const [open, setOpen] = useState(false);",
      "",
      "  return (",
      "    <>",
      "      {/* ButtonProps is presentational (no onClick), so the demo attaches the click to a wrapper. */}",
      "      <span onClick={() => setOpen(true)}>",
      '        <Button label="Open drawer" variant="primary" />',
      "      </span>",
      `      ${element.split("\n").join("\n      ")}`,
      "    </>",
      "  );",
      "}",
    ].join("\n");
  },
};

// --------------------------------------------------------------------- popover

function PopoverDemo({ values }: DemoProps): ReactElement {
  return (
    <Popover
      id="demo-popover"
      trigger={text(values, "trigger", "Show details")}
      side={sel<PopoverSide>(values, "side", "bottom")}
      align={sel<PopoverAlign>(values, "align", "center")}
    >
      <p style={{ margin: 0 }}>{text(values, "body", "Anchored panel content. Escape or an outside click closes it.")}</p>
    </Popover>
  );
}

const popover: Demo = {
  id: "popover",
  title: "Popover",
  family: "overlay",
  description:
    "Anchored interactive panel toggled by its trigger button with Escape and outside-click dismissal, wired through useOverlay (aria-haspopup=\"dialog\", aria-expanded, aria-controls).",
  defaults: {
    trigger: "Show details",
    body: "Anchored panel content. Escape or an outside click closes it.",
    side: "",
    align: "",
  },
  controls: [
    { kind: "text", prop: "trigger", label: "Trigger label" },
    { kind: "text", prop: "body", label: "Content text" },
    { kind: "select", prop: "side", label: "Side", options: enumOptions(POPOVER_SIDES) },
    { kind: "select", prop: "align", label: "Align", options: enumOptions(POPOVER_ALIGNS) },
  ],
  props: [
    { name: "id", type: "string", description: "Base id; trigger/content get {id}-trigger / {id}-content. Valid HTML id." },
    { name: "trigger", type: "string", description: "Trigger button label. Must be non-empty." },
    { name: "children", type: "ReactNode", description: "Popover content." },
    { name: "open", type: "boolean", default: "undefined", description: "Controlled open state. Omit for uncontrolled usage with defaultOpen." },
    { name: "defaultOpen", type: "boolean", default: "false", description: "Initial open state when uncontrolled." },
    { name: "onOpenChange", type: "(open: boolean) => void", default: "undefined", description: "Called with the next open state." },
    { name: "side", type: '"top" | "bottom" | "left" | "right"', default: '"bottom"', description: "Placement relative to the trigger (POPOVER_SIDES)." },
    { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Alignment along the side (POPOVER_ALIGNS)." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: PopoverDemo,
  note: "Uncontrolled by default: the bricks-js overlay controller toggles open state, closes on Escape and outside clicks. Pass open + onOpenChange to control it.",
  code: (v) =>
    snippet(
      [importBrick("Popover", "popover")],
      jsx(
        "Popover",
        [
          ["id", q("details-popover")],
          ["trigger", q(text(v, "trigger", "Show details"))],
          ["side", optAttr(v, "side")],
          ["align", optAttr(v, "align")],
        ],
        `<p>${text(v, "body", "Anchored panel content.")}</p>`,
      ),
    ),
};

export const OVERLAY_DEMOS: readonly Demo[] = [dialog, drawer, popover];
