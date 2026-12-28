import type { ComponentType } from "react";

export type Family = "primitives" | "forms" | "navigation" | "feedback" | "overlay" | "data";

export const FAMILIES: ReadonlyArray<{ id: Family; title: string }> = [
  { id: "primitives", title: "Primitives" },
  { id: "forms", title: "Forms" },
  { id: "navigation", title: "Navigation" },
  { id: "feedback", title: "Feedback" },
  { id: "overlay", title: "Overlay" },
  { id: "data", title: "Data display" },
];

export function familyTitle(family: Family): string {
  return FAMILIES.find((entry) => entry.id === family)?.title ?? family;
}

export type ItemValue = Record<string, string | number | boolean>;
export type Value = string | number | boolean | ItemValue[];
export type Values = Record<string, Value>;

export interface SelectOptionControl {
  value: string;
  label: string;
}

export interface ItemField {
  prop: string;
  label: string;
  kind: "text" | "boolean" | "select";
  options?: readonly SelectOptionControl[];
}

export type Control =
  | { kind: "text"; prop: string; label: string; placeholder?: string }
  | {
      kind: "select";
      prop: string;
      label: string;
      options: readonly SelectOptionControl[];
    }
  | { kind: "boolean"; prop: string; label: string }
  | { kind: "number"; prop: string; label: string; min?: number; max?: number; step?: number }
  | {
      kind: "items";
      prop: string;
      label: string;
      fields: readonly ItemField[];
      create: () => ItemValue;
      min?: number;
      max?: number;
      addLabel?: string;
      itemLabel?: string;
    };

export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface DemoProps {
  values: Values;
}

export type DemoComponent = ComponentType<DemoProps>;

export interface Demo {
  /** Brick id, e.g. "button". Matches packages/<id>/ and the hash route. */
  id: string;
  /** PascalCase component name, e.g. "Button". */
  title: string;
  family: Family;
  description: string;
  defaults: Values;
  controls: readonly Control[];
  props: readonly PropRow[];
  /** Builds the JSX usage snippet for the current playground values. */
  code: (values: Values) => string;
  /** Renders the real component with internal React state for interactivity. */
  component: DemoComponent;
  /** Remount the preview when values change (needed for uncontrolled defaultValue/defaultChecked props). */
  remountOnChange?: boolean;
  /** Controlled vs uncontrolled note, shown under the playground. */
  note?: string;
}

/** Option list helper: an explicit "(default)" entry plus the allowed values. */
export function enumOptions(values: readonly string[], defaultLabel = "default"): SelectOptionControl[] {
  return [
    { value: "", label: `(${defaultLabel})` },
    ...values.map((value) => ({ value, label: value })),
  ];
}
