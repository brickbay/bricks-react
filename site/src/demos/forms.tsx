import type { ReactElement } from "react";
import { Checkbox } from "../../../packages/checkbox/index.ts";
import { Field } from "../../../packages/field/index.ts";
import { Input } from "../../../packages/input/index.ts";
import { Progress } from "../../../packages/progress/index.ts";
import { Radio } from "../../../packages/radio/index.ts";
import { Select } from "../../../packages/select/index.ts";
import type { SelectOption } from "../../../packages/select/index.ts";
import { Switch } from "../../../packages/switch/index.ts";
import { Textarea } from "../../../packages/textarea/index.ts";
import type { Demo, DemoProps } from "../types.ts";
import {
  bool,
  boolAttr,
  importBrick,
  jsx,
  jsxList,
  num,
  optAttr,
  q,
  snippet,
  str,
  text,
  x,
} from "../values.ts";

// ---------------------------------------------------------------------- input

function InputDemo({ values }: DemoProps): ReactElement {
  return (
    <Input
      id="demo-input"
      name="email"
      type={text(values, "type", "text")}
      value={str(values, "value")}
      placeholder={str(values, "placeholder") || undefined}
      invalid={bool(values, "invalid")}
      required={bool(values, "required")}
      disabled={bool(values, "disabled")}
      readonly={bool(values, "readonly")}
      autocomplete={str(values, "autocomplete") || undefined}
    />
  );
}

const input: Demo = {
  id: "input",
  title: "Input",
  family: "forms",
  description:
    "Single-line text input with invalid, required, disabled, and readonly states plus aria-describedby / aria-invalid wiring. The value is an uncontrolled defaultValue.",
  defaults: {
    placeholder: "you@example.com",
    value: "",
    type: "text",
    invalid: false,
    required: false,
    disabled: false,
    readonly: false,
    autocomplete: "email",
  },
  controls: [
    { kind: "text", prop: "placeholder", label: "placeholder" },
    { kind: "text", prop: "value", label: "value (defaultValue)", placeholder: "(initial value)" },
    {
      kind: "select",
      prop: "type",
      label: "type",
      options: ["text", "email", "password", "search", "number", "tel", "url"].map((type) => ({
        value: type,
        label: type,
      })),
    },
    { kind: "boolean", prop: "invalid", label: "invalid" },
    { kind: "boolean", prop: "required", label: "required" },
    { kind: "boolean", prop: "disabled", label: "disabled" },
    { kind: "boolean", prop: "readonly", label: "readonly" },
  ],
  props: [
    { name: "id", type: "string", description: "Input id (valid HTML id); must match the Field label's htmlFor." },
    { name: "name", type: "string", default: "undefined", description: "Form field name." },
    { name: "type", type: "string", default: '"text"', description: "Native input type (text, email, password, …)." },
    { name: "value", type: "string", default: '""', description: "Initial value, applied as defaultValue (uncontrolled)." },
    { name: "placeholder", type: "string", default: "undefined", description: "Placeholder text." },
    { name: "describedBy", type: "string", default: '""', description: "Space-separated hint/error ids for aria-describedby." },
    { name: "invalid", type: "boolean", default: "false", description: "Adds .bb-input--invalid and aria-invalid=\"true\"." },
    { name: "required", type: "boolean", default: "false", description: "Native required attribute." },
    { name: "disabled", type: "boolean", default: "false", description: "Native disabled attribute." },
    { name: "readonly", type: "boolean", default: "false", description: "Native readOnly attribute." },
    { name: "autocomplete", type: "string", default: "undefined", description: "autocomplete token (e.g. \"email\")." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: InputDemo,
  remountOnChange: true,
  note: "value sets the initial (uncontrolled) defaultValue; to control the input from React state, wrap it with a Field or pass a key/ref and read the value on change.",
  code: (v) =>
    snippet(
      [importBrick("Input", "input")],
      jsx("Input", [
        ["id", q("email")],
        ["name", q("email")],
        ["type", str(v, "type") === "text" ? false : q(str(v, "type"))],
        ["value", optAttr(v, "value")],
        ["placeholder", optAttr(v, "placeholder")],
        ["invalid", boolAttr(v, "invalid")],
        ["required", boolAttr(v, "required")],
        ["disabled", boolAttr(v, "disabled")],
        ["readonly", boolAttr(v, "readonly")],
        ["autocomplete", optAttr(v, "autocomplete")],
      ]),
    ),
};

// ------------------------------------------------------------------- textarea

function TextareaDemo({ values }: DemoProps): ReactElement {
  return (
    <Textarea
      id="demo-textarea"
      name="notes"
      value={str(values, "value")}
      rows={Math.min(12, Math.max(1, Math.round(num(values, "rows", 4))))}
      placeholder={str(values, "placeholder") || undefined}
      invalid={bool(values, "invalid")}
      required={bool(values, "required")}
      disabled={bool(values, "disabled")}
      readonly={bool(values, "readonly")}
    />
  );
}

const textarea: Demo = {
  id: "textarea",
  title: "Textarea",
  family: "forms",
  description:
    "Multi-line text entry with a configurable row count and the same invalid/required/disabled/readonly ARIA wiring as Input.",
  defaults: {
    placeholder: "Leave a note for the reviewer…",
    value: "",
    rows: 4,
    invalid: false,
    required: false,
    disabled: false,
    readonly: false,
  },
  controls: [
    { kind: "text", prop: "placeholder", label: "placeholder" },
    { kind: "text", prop: "value", label: "value (defaultValue)", placeholder: "(initial value)" },
    { kind: "number", prop: "rows", label: "rows", min: 1, max: 12 },
    { kind: "boolean", prop: "invalid", label: "invalid" },
    { kind: "boolean", prop: "required", label: "required" },
    { kind: "boolean", prop: "disabled", label: "disabled" },
    { kind: "boolean", prop: "readonly", label: "readonly" },
  ],
  props: [
    { name: "id", type: "string", description: "Textarea id (valid HTML id)." },
    { name: "name", type: "string", default: "undefined", description: "Form field name." },
    { name: "value", type: "string", default: '""', description: "Initial value, applied as defaultValue (uncontrolled)." },
    { name: "rows", type: "number", default: "4", description: "Visible row count; positive integer." },
    { name: "placeholder", type: "string", default: "undefined", description: "Placeholder text." },
    { name: "describedBy", type: "string", default: '""', description: "Space-separated hint/error ids for aria-describedby." },
    { name: "invalid", type: "boolean", default: "false", description: "Adds .bb-textarea--invalid and aria-invalid=\"true\"." },
    { name: "required", type: "boolean", default: "false", description: "Native required attribute." },
    { name: "disabled", type: "boolean", default: "false", description: "Native disabled attribute." },
    { name: "readonly", type: "boolean", default: "false", description: "Native readOnly attribute." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: TextareaDemo,
  remountOnChange: true,
  note: "Like Input, value is an initial defaultValue; the textarea is uncontrolled after mount.",
  code: (v) =>
    snippet(
      [importBrick("Textarea", "textarea")],
      jsx("Textarea", [
        ["id", q("notes")],
        ["name", q("notes")],
        ["rows", Math.round(num(v, "rows", 4)) === 4 ? false : x(String(Math.round(num(v, "rows", 4))))],
        ["value", optAttr(v, "value")],
        ["placeholder", optAttr(v, "placeholder")],
        ["invalid", boolAttr(v, "invalid")],
        ["required", boolAttr(v, "required")],
        ["disabled", boolAttr(v, "disabled")],
        ["readonly", boolAttr(v, "readonly")],
      ]),
    ),
};

// --------------------------------------------------------------------- select

const FRUIT_OPTIONS: SelectOption[] = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "durian", label: "Durian (sold out)", disabled: true },
];

function SelectDemo({ values }: DemoProps): ReactElement {
  return (
    <Select
      id="demo-select"
      name="fruit"
      options={FRUIT_OPTIONS}
      value={str(values, "value")}
      placeholder={str(values, "placeholder")}
      invalid={bool(values, "invalid")}
      required={bool(values, "required")}
      disabled={bool(values, "disabled")}
    />
  );
}

const select: Demo = {
  id: "select",
  title: "Select",
  family: "forms",
  description:
    "Native select over a short option list with an optional placeholder and disabled options. The chosen value is an uncontrolled defaultValue.",
  defaults: {
    placeholder: "Pick a fruit",
    value: "",
    invalid: false,
    required: false,
    disabled: false,
  },
  controls: [
    { kind: "text", prop: "placeholder", label: "placeholder" },
    {
      kind: "select",
      prop: "value",
      label: "value (defaultValue)",
      options: [
        { value: "", label: "(none)" },
        { value: "apple", label: "apple" },
        { value: "banana", label: "banana" },
        { value: "cherry", label: "cherry" },
      ],
    },
    { kind: "boolean", prop: "invalid", label: "invalid" },
    { kind: "boolean", prop: "required", label: "required" },
    { kind: "boolean", prop: "disabled", label: "disabled" },
  ],
  props: [
    { name: "id", type: "string", description: "Select id (valid HTML id)." },
    { name: "name", type: "string", default: "undefined", description: "Form field name." },
    { name: "options", type: "SelectOption[]", description: "Non-empty list of { value: string | number; label: string; disabled?: boolean }." },
    { name: "value", type: "string | number", default: '""', description: "Selected value, applied as defaultValue." },
    { name: "placeholder", type: "string", default: '""', description: "Leading empty-option label (disabled when required)." },
    { name: "describedBy", type: "string", default: '""', description: "Space-separated hint/error ids for aria-describedby." },
    { name: "invalid", type: "boolean", default: "false", description: "Adds .bb-select--invalid and aria-invalid=\"true\"." },
    { name: "required", type: "boolean", default: "false", description: "Native required attribute." },
    { name: "disabled", type: "boolean", default: "false", description: "Native disabled attribute." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: SelectDemo,
  remountOnChange: true,
  note: "value is the initial selection (defaultValue); listen to the native change event or use useForm for controlled form state.",
  code: (v) =>
    snippet(
      [importBrick("Select", "select")],
      jsx("Select", [
        ["id", q("fruit")],
        ["name", q("fruit")],
        [
          "options",
          jsxList([
            '{ value: "apple", label: "Apple" }',
            '{ value: "banana", label: "Banana" }',
            '{ value: "cherry", label: "Cherry" }',
            '{ value: "durian", label: "Durian (sold out)", disabled: true }',
          ]),
        ],
        ["value", optAttr(v, "value")],
        ["placeholder", optAttr(v, "placeholder")],
        ["invalid", boolAttr(v, "invalid")],
        ["required", boolAttr(v, "required")],
        ["disabled", boolAttr(v, "disabled")],
      ]),
    ),
};

// ------------------------------------------------------------------- checkbox

function CheckboxDemo({ values }: DemoProps): ReactElement {
  return (
    <Checkbox
      id="demo-checkbox"
      name="terms"
      value={text(values, "value", "accepted")}
      label={text(values, "label", "Accept the terms")}
      checked={bool(values, "checked")}
      invalid={bool(values, "invalid")}
      required={bool(values, "required")}
      disabled={bool(values, "disabled")}
    />
  );
}

const checkbox: Demo = {
  id: "checkbox",
  title: "Checkbox",
  family: "forms",
  description:
    "Single boolean opt-in rendered as a labelled .bb-checkbox with checked, required, disabled, and invalid ARIA wiring.",
  defaults: {
    label: "Accept the terms",
    checked: false,
    invalid: false,
    required: false,
    disabled: false,
    value: "accepted",
  },
  controls: [
    { kind: "text", prop: "label", label: "Label" },
    { kind: "boolean", prop: "checked", label: "checked (defaultChecked)" },
    { kind: "boolean", prop: "required", label: "required" },
    { kind: "boolean", prop: "disabled", label: "disabled" },
    { kind: "boolean", prop: "invalid", label: "invalid" },
  ],
  props: [
    { name: "id", type: "string", description: "Checkbox id (valid HTML id)." },
    { name: "name", type: "string", default: "undefined", description: "Form field name." },
    { name: "value", type: "string", default: '"on"', description: "Submitted value when checked." },
    { name: "label", type: "string", description: "Visible label text. Must be non-empty." },
    { name: "checked", type: "boolean", default: "false", description: "Initial checked state (defaultChecked; uncontrolled)." },
    { name: "describedBy", type: "string", default: '""', description: "Space-separated hint/error ids for aria-describedby." },
    { name: "invalid", type: "boolean", default: "false", description: "Adds .bb-checkbox--invalid and aria-invalid=\"true\"." },
    { name: "required", type: "boolean", default: "false", description: "Native required attribute." },
    { name: "disabled", type: "boolean", default: "false", description: "Native disabled attribute." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: CheckboxDemo,
  remountOnChange: true,
  note: "checked is the initial defaultChecked state; after mount the browser owns the checked state.",
  code: (v) =>
    snippet(
      [importBrick("Checkbox", "checkbox")],
      jsx("Checkbox", [
        ["id", q("terms")],
        ["name", q("terms")],
        ["value", optAttr(v, "value")],
        ["label", q(text(v, "label", "Accept the terms"))],
        ["checked", boolAttr(v, "checked")],
        ["required", boolAttr(v, "required")],
        ["disabled", boolAttr(v, "disabled")],
        ["invalid", boolAttr(v, "invalid")],
      ]),
    ),
};

// ---------------------------------------------------------------------- radio

function RadioDemo({ values }: DemoProps): ReactElement {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <Radio
        id="demo-radio-email"
        name="contact"
        value="email"
        label={text(values, "label", "Email")}
        checked={bool(values, "checked")}
        invalid={bool(values, "invalid")}
        required={bool(values, "required")}
        disabled={bool(values, "disabled")}
      />
      <Radio id="demo-radio-sms" name="contact" value="sms" label="SMS" invalid={bool(values, "invalid")} />
    </div>
  );
}

const radio: Demo = {
  id: "radio",
  title: "Radio",
  family: "forms",
  description:
    "Mutually exclusive option. Radios sharing a name form a group; each renders a labelled .bb-radio with checked, required, disabled, and invalid wiring.",
  defaults: {
    label: "Email",
    checked: true,
    invalid: false,
    required: false,
    disabled: false,
  },
  controls: [
    { kind: "text", prop: "label", label: "First option label" },
    { kind: "boolean", prop: "checked", label: "checked (first option)" },
    { kind: "boolean", prop: "required", label: "required" },
    { kind: "boolean", prop: "disabled", label: "disabled (first option)" },
    { kind: "boolean", prop: "invalid", label: "invalid (group)" },
  ],
  props: [
    { name: "id", type: "string", description: "Radio id (valid HTML id)." },
    { name: "name", type: "string", description: "Group name shared by all radios in the group. Must be non-empty." },
    { name: "value", type: "string", default: '"on"', description: "Submitted value when selected." },
    { name: "label", type: "string", description: "Visible label text. Must be non-empty." },
    { name: "checked", type: "boolean", default: "false", description: "Initial checked state (defaultChecked; uncontrolled)." },
    { name: "describedBy", type: "string", default: '""', description: "Space-separated hint/error ids for aria-describedby." },
    { name: "invalid", type: "boolean", default: "false", description: "Adds .bb-radio--invalid and aria-invalid=\"true\"." },
    { name: "required", type: "boolean", default: "false", description: "Native required attribute (one radio per group)." },
    { name: "disabled", type: "boolean", default: "false", description: "Native disabled attribute." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: RadioDemo,
  remountOnChange: true,
  note: "Use the same name on every Radio in the group; checked is the initial defaultChecked state.",
  code: (v) =>
    snippet(
      [importBrick("Radio", "radio")],
      jsx("Radio", [
        ["id", q("contact-email")],
        ["name", q("contact")],
        ["value", q("email")],
        ["label", q(text(v, "label", "Email"))],
        ["checked", boolAttr(v, "checked")],
        ["required", boolAttr(v, "required")],
        ["disabled", boolAttr(v, "disabled")],
        ["invalid", boolAttr(v, "invalid")],
      ]) +
        "\n" +
        jsx("Radio", [
          ["id", q("contact-sms")],
          ["name", q("contact")],
          ["value", q("sms")],
          ["label", q("SMS")],
        ]),
    ),
};

// --------------------------------------------------------------------- switch

function SwitchDemo({ values }: DemoProps): ReactElement {
  return (
    <Switch
      id="demo-switch"
      name="notifications"
      value={text(values, "value", "on")}
      label={text(values, "label", "Email notifications")}
      checked={bool(values, "checked")}
      invalid={bool(values, "invalid")}
      required={bool(values, "required")}
      disabled={bool(values, "disabled")}
    />
  );
}

const switchDemo: Demo = {
  id: "switch",
  title: "Switch",
  family: "forms",
  description:
    "On/off setting rendered as a checkbox input with role=\"switch\" and a styled .bb-switch track and thumb.",
  defaults: {
    label: "Email notifications",
    checked: true,
    invalid: false,
    required: false,
    disabled: false,
    value: "on",
  },
  controls: [
    { kind: "text", prop: "label", label: "Label" },
    { kind: "boolean", prop: "checked", label: "checked (defaultChecked)" },
    { kind: "boolean", prop: "required", label: "required" },
    { kind: "boolean", prop: "disabled", label: "disabled" },
    { kind: "boolean", prop: "invalid", label: "invalid" },
  ],
  props: [
    { name: "id", type: "string", description: "Switch id (valid HTML id)." },
    { name: "name", type: "string", default: "undefined", description: "Form field name." },
    { name: "value", type: "string", default: '"on"', description: "Submitted value when on." },
    { name: "label", type: "string", description: "Visible label text. Must be non-empty." },
    { name: "checked", type: "boolean", default: "false", description: "Initial on/off state (defaultChecked; uncontrolled)." },
    { name: "describedBy", type: "string", default: '""', description: "Space-separated hint/error ids for aria-describedby." },
    { name: "invalid", type: "boolean", default: "false", description: "Adds .bb-switch--invalid and aria-invalid=\"true\"." },
    { name: "required", type: "boolean", default: "false", description: "Native required attribute." },
    { name: "disabled", type: "boolean", default: "false", description: "Native disabled attribute." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: SwitchDemo,
  remountOnChange: true,
  note: "checked is the initial defaultChecked state; the switch is uncontrolled after mount.",
  code: (v) =>
    snippet(
      [importBrick("Switch", "switch")],
      jsx("Switch", [
        ["id", q("notifications")],
        ["name", q("notifications")],
        ["label", q(text(v, "label", "Email notifications"))],
        ["checked", boolAttr(v, "checked")],
        ["required", boolAttr(v, "required")],
        ["disabled", boolAttr(v, "disabled")],
        ["invalid", boolAttr(v, "invalid")],
      ]),
    ),
};

// ---------------------------------------------------------------------- field

function FieldDemo({ values }: DemoProps): ReactElement {
  const hint = str(values, "hint");
  const error = str(values, "error");
  return (
    <Field
      id="demo-field"
      label={text(values, "label", "Work email")}
      hint={hint}
      error={error}
      required={bool(values, "required")}
      control={(aria) => (
        <Input
          id={aria.id}
          name="work-email"
          type="email"
          placeholder="you@company.com"
          describedBy={aria.describedBy}
          invalid={aria.invalid}
          required={aria.required}
        />
      )}
    />
  );
}

const field: Demo = {
  id: "field",
  title: "Field",
  family: "forms",
  description:
    "Wires a form control to its label, hint, error text, and required mark. The control render prop receives { id, describedBy, invalid, required } so aria-describedby and aria-invalid stay in sync.",
  defaults: {
    label: "Work email",
    hint: "We only use this for billing receipts.",
    error: "",
    required: true,
  },
  controls: [
    { kind: "text", prop: "label", label: "Label" },
    { kind: "text", prop: "hint", label: "Hint text", placeholder: "(optional)" },
    { kind: "text", prop: "error", label: "Error text", placeholder: "(empty = valid)" },
    { kind: "boolean", prop: "required", label: "required" },
  ],
  props: [
    { name: "id", type: "string", description: "Control id (valid HTML id); passed to the control via aria.id." },
    { name: "label", type: "string", description: "Field label text. Must be non-empty." },
    { name: "hint", type: "string", default: '""', description: "Optional hint text; rendered with id {id}-hint and added to aria-describedby." },
    { name: "error", type: "string", default: '""', description: "Optional error text (role=\"alert\"); sets invalid when non-empty and adds {id}-error to aria-describedby." },
    { name: "required", type: "boolean", default: "false", description: "Shows the required mark and passes required to the control." },
    { name: "control", type: "(aria: FieldAria) => ReactNode", description: "Render prop receiving { id, describedBy, invalid, required } for the Input/Select/Textarea." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: FieldDemo,
  note: "Field is layout + ARIA only; the control is whatever you return from the control render prop (Input, Select, Textarea, or any custom control).",
  code: (v) =>
    snippet(
      [importBrick("Field", "field"), importBrick("Input", "input")],
      jsx(
        "Field",
        [
          ["id", q("work-email")],
          ["label", q(text(v, "label", "Work email"))],
          ["hint", optAttr(v, "hint")],
          ["error", optAttr(v, "error")],
          ["required", boolAttr(v, "required")],
          ["control", x("(aria) => (\n      <Input\n        id={aria.id}\n        describedBy={aria.describedBy}\n        invalid={aria.invalid}\n        required={aria.required}\n      />\n    )")],
        ],
      ),
    ),
};

// ------------------------------------------------------------------- progress

function ProgressDemo({ values }: DemoProps): ReactElement {
  const max = Math.max(1, Math.round(num(values, "max", 100)));
  const raw = Math.round(num(values, "value", 60));
  const value = Math.min(Math.max(raw, 0), max);
  return (
    <Progress
      label={text(values, "label", "Uploading files")}
      value={value}
      max={max}
      showValue={bool(values, "showValue")}
      indeterminate={bool(values, "indeterminate")}
    />
  );
}

const progress: Demo = {
  id: "progress",
  title: "Progress",
  family: "forms",
  description:
    "Completion or indeterminate progress using the native progress element, with a visible label and optional percentage readout.",
  defaults: { label: "Uploading files", value: 60, max: 100, showValue: true, indeterminate: false },
  controls: [
    { kind: "text", prop: "label", label: "Label" },
    { kind: "number", prop: "value", label: "value", min: 0, max: 100 },
    { kind: "number", prop: "max", label: "max", min: 1, max: 100 },
    { kind: "boolean", prop: "showValue", label: "showValue" },
    { kind: "boolean", prop: "indeterminate", label: "indeterminate" },
  ],
  props: [
    { name: "value", type: "number", default: "undefined", description: "Current progress value, clamped to 0..max. Required unless indeterminate is true." },
    { name: "max", type: "number", default: "100", description: "Maximum value; positive number." },
    { name: "label", type: "string", description: "Visible label and aria-label. Must be non-empty." },
    { name: "showValue", type: "boolean", default: "false", description: "Shows the rounded percentage beside the label." },
    { name: "indeterminate", type: "boolean", default: "false", description: "Renders an indeterminate bar (no value/max attributes)." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: ProgressDemo,
  code: (v) => {
    const indeterminate = bool(v, "indeterminate");
    const max = Math.max(1, Math.round(num(v, "max", 100)));
    const value = Math.min(Math.max(Math.round(num(v, "value", 60)), 0), max);
    return snippet(
      [importBrick("Progress", "progress")],
      jsx("Progress", [
        ["label", q(text(v, "label", "Uploading files"))],
        ["value", indeterminate ? false : x(String(value))],
        ["max", indeterminate || max === 100 ? false : x(String(max))],
        ["showValue", boolAttr(v, "showValue")],
        ["indeterminate", boolAttr(v, "indeterminate")],
      ]),
    );
  },
};

export const FORMS_DEMOS: readonly Demo[] = [
  input,
  textarea,
  select,
  checkbox,
  radio,
  switchDemo,
  field,
  progress,
];
