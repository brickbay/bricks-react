import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "../../../packages/button/index.ts";
import { Notice, NOTICE_TONES } from "../../../packages/notice/index.ts";
import type { NoticeTone } from "../../../packages/notice/index.ts";
import { Toast, TOAST_TONES } from "../../../packages/toast/index.ts";
import type { ToastTone } from "../../../packages/toast/index.ts";
import { Tooltip, TOOLTIP_SIDES } from "../../../packages/tooltip/index.ts";
import type { TooltipSide } from "../../../packages/tooltip/index.ts";
import type { Demo, DemoProps } from "../types.ts";
import { Clickable } from "./shared.tsx";
import { enumOptions } from "../types.ts";
import {
  bool,
  importBrick,
  jsx,
  optAttr,
  q,
  sel,
  snippet,
  str,
  text,
  x,
} from "../values.ts";

// --------------------------------------------------------------------- notice

function NoticeDemo({ values }: DemoProps): ReactElement {
  const title = str(values, "title").trim();
  return (
    <Notice tone={sel<NoticeTone>(values, "tone", "info")} title={title === "" ? undefined : title}>
      {text(values, "body", "Your changes are saved automatically.")}
    </Notice>
  );
}

const notice: Demo = {
  id: "notice",
  title: "Notice",
  family: "feedback",
  description:
    "Inline status or alert region with a semantic tone, icon, optional title, and role=\"status\" (info/success) or role=\"alert\" (warning/danger).",
  defaults: {
    tone: "",
    title: "Heads up",
    body: "Your changes are saved automatically.",
  },
  controls: [
    { kind: "select", prop: "tone", label: "Tone", options: enumOptions(NOTICE_TONES) },
    { kind: "text", prop: "title", label: "Title", placeholder: "(optional)" },
    { kind: "text", prop: "body", label: "Body text" },
  ],
  props: [
    { name: "tone", type: '"info" | "success" | "warning" | "danger"', default: '"info"', description: "Semantic tone (NOTICE_TONES); warning/danger switch the role to alert." },
    { name: "title", type: "string", default: "undefined", description: "Optional bold title. Must be non-empty when provided." },
    { name: "children", type: "ReactNode", description: "Notice body content." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: NoticeDemo,
  code: (v) =>
    snippet(
      [importBrick("Notice", "notice")],
      jsx(
        "Notice",
        [
          ["tone", optAttr(v, "tone")],
          ["title", optAttr(v, "title")],
        ],
        text(v, "body", "Your changes are saved automatically."),
      ),
    ),
};

// ---------------------------------------------------------------------- toast

function ToastDemo({ values }: DemoProps): ReactElement {
  const [visible, setVisible] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const title = str(values, "title").trim();
  const dismissLabel = text(values, "dismissLabel", "Dismiss");
  if (!visible) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <p className="preview-result" role="status">
          {dismissed ? "Toast dismissed via onDismiss." : "Toast hidden."}
        </p>
        <Clickable
          onAction={() => {
            setVisible(true);
            setDismissed(false);
          }}
        >
          <Button label="Show toast again" variant="default" />
        </Clickable>
      </div>
    );
  }
  return (
    <Toast
      id="demo-toast"
      tone={sel<ToastTone>(values, "tone", "info")}
      title={title === "" ? undefined : title}
      dismissible={bool(values, "dismissible")}
      dismissLabel={dismissLabel}
      onDismiss={() => {
        setVisible(false);
        setDismissed(true);
      }}
    >
      {text(values, "body", "Project settings saved.")}
    </Toast>
  );
}

const toast: Demo = {
  id: "toast",
  title: "Toast",
  family: "feedback",
  description:
    "Non-blocking action feedback with tones, role=\"status\"/\"alert\", and a dismiss button that calls onDismiss. This demo removes the toast when dismissed and lets you bring it back.",
  defaults: {
    tone: "",
    title: "Saved",
    body: "Project settings saved.",
    dismissible: true,
    dismissLabel: "Dismiss",
  },
  controls: [
    { kind: "select", prop: "tone", label: "Tone", options: enumOptions(TOAST_TONES) },
    { kind: "text", prop: "title", label: "Title", placeholder: "(optional)" },
    { kind: "text", prop: "body", label: "Body text" },
    { kind: "boolean", prop: "dismissible", label: "dismissible" },
    { kind: "text", prop: "dismissLabel", label: "dismissLabel" },
  ],
  props: [
    { name: "tone", type: '"info" | "success" | "warning" | "danger"', default: '"info"', description: "Semantic tone (TOAST_TONES); warning/danger switch the role to alert." },
    { name: "title", type: "string", default: "undefined", description: "Optional title. Must be non-empty when provided." },
    { name: "children", type: "ReactNode", description: "Toast body content." },
    { name: "id", type: "string", default: "undefined", description: "Optional element id." },
    { name: "dismissible", type: "boolean", default: "true", description: "Shows the .bb-toast__close button (data-bb-toast-dismiss)." },
    { name: "dismissLabel", type: "string", default: '"Dismiss"', description: "aria-label for the dismiss button. Must be non-empty." },
    { name: "onDismiss", type: "() => void", default: "undefined", description: "Called when the dismiss button is pressed; the parent decides whether to unmount." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: ToastDemo,
  note: "Toast is presentational: keep it mounted in your own state and unmount it from onDismiss (as this demo does).",
  code: (v) =>
    snippet(
      [
        "import { useState } from \"react\";",
        importBrick("Toast", "toast"),
      ],
      jsx(
        "Toast",
        [
          ["id", q("saved-toast")],
          ["tone", optAttr(v, "tone")],
          ["title", optAttr(v, "title")],
          ["dismissible", bool(v, "dismissible") ? false : x("false")],
          ["dismissLabel", text(v, "dismissLabel", "Dismiss") === "Dismiss" ? false : q(text(v, "dismissLabel", "Dismiss"))],
          ["onDismiss", x("() => setVisible(false)")],
        ],
        text(v, "body", "Project settings saved."),
      ),
      "const [visible, setVisible] = useState(true);",
    ),
};

// -------------------------------------------------------------------- tooltip

function TooltipDemo({ values }: DemoProps): ReactElement {
  return (
    <Tooltip
      id="demo-tooltip"
      label={text(values, "label", "Copy to clipboard")}
      side={sel<TooltipSide>(values, "side", "top")}
    >
      <Button label={text(values, "trigger", "Hover or focus me")} variant="default" />
    </Tooltip>
  );
}

const tooltip: Demo = {
  id: "tooltip",
  title: "Tooltip",
  family: "feedback",
  description:
    "Short helper text revealed on hover or keyboard focus via CSS, wired with aria-describedby to a role=\"tooltip\" element. The trigger is focusable.",
  defaults: { label: "Copy to clipboard", trigger: "Hover or focus me", side: "" },
  controls: [
    { kind: "text", prop: "label", label: "Tooltip text" },
    { kind: "text", prop: "trigger", label: "Trigger text" },
    { kind: "select", prop: "side", label: "Side", options: enumOptions(TOOLTIP_SIDES) },
  ],
  props: [
    { name: "id", type: "string", description: "Base id; the tooltip content gets {id}-content. Valid HTML id." },
    { name: "label", type: "string", description: "Tooltip text. Must be non-empty." },
    { name: "children", type: "ReactNode", description: "Trigger content rendered inside the focusable .bb-tooltip__trigger." },
    { name: "side", type: '"top" | "bottom" | "left" | "right"', default: '"top"', description: "Placement of the tooltip bubble (TOOLTIP_SIDES)." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: TooltipDemo,
  code: (v) =>
    snippet(
      [importBrick("Tooltip", "tooltip"), importBrick("Button", "button")],
      jsx(
        "Tooltip",
        [
          ["id", q("copy-tip")],
          ["label", q(text(v, "label", "Copy to clipboard"))],
          ["side", optAttr(v, "side")],
        ],
        `<Button label=${q(text(v, "trigger", "Hover or focus me"))} variant="default" />`,
      ),
    ),
};

export const FEEDBACK_DEMOS: readonly Demo[] = [notice, toast, tooltip];
