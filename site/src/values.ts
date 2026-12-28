import type { ItemValue, Values } from "./types.ts";

/** Read a string value from playground values (falls back when missing or wrong type). */
export function str(values: Values, prop: string, fallback = ""): string {
  const value = values[prop];
  return typeof value === "string" ? value : fallback;
}

/** Read a required non-empty string value from playground values (empty input falls back). */
export function text(values: Values, prop: string, fallback: string): string {
  const value = str(values, prop);
  return value.trim() === "" ? fallback : value;
}

/** JSX attribute for an optional string control: quoted value or omitted. */
export function optAttr(values: Values, prop: string): string | false {
  const value = str(values, prop);
  return value === "" ? false : q(value);
}

/** JSX attribute for a boolean control: `{true}` when checked, omitted otherwise. */
export function boolAttr(values: Values, prop: string): string | false {
  return bool(values, prop) ? x("true") : false;
}

/** Read a number value from playground values. */
export function num(values: Values, prop: string, fallback = 0): number {
  const value = values[prop];
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

/** Read a boolean value from playground values. */
export function bool(values: Values, prop: string): boolean {
  return values[prop] === true;
}

/** Read an item list from playground values. */
export function list(values: Values, prop: string): ItemValue[] {
  const value = values[prop];
  return Array.isArray(value) ? value : [];
}

/** Read a string field of an item record. */
export function itemStr(item: ItemValue, prop: string, fallback = ""): string {
  const value = item[prop];
  return typeof value === "string" ? value : fallback;
}

/** Read a boolean field of an item record. */
export function itemBool(item: ItemValue, prop: string): boolean {
  return item[prop] === true;
}

/** Read an enum value, using `fallback` when the select is on "(default)". */
export function sel<T extends string>(values: Values, prop: string, fallback: T): T {
  const value = values[prop];
  if (typeof value === "string" && value !== "") return value as T;
  return fallback;
}

/** Read an optional enum value; returns undefined when the select is on "(none)". */
export function optSel<T extends string>(values: Values, prop: string): T | undefined {
  const value = values[prop];
  if (typeof value === "string" && value !== "") return value as T;
  return undefined;
}

// ---------------------------------------------------------------- JSX snippet helpers

/** A quoted JSX string attribute value: q('Deploy') -> `"Deploy"`. */
export function q(value: string): string {
  return JSON.stringify(value);
}

/** A JSX expression attribute value: x('true') -> `{true}`, x('items') -> `{items}`. */
export function x(expr: string): string {
  return `{${expr}}`;
}

export type Attr = [name: string, value: string | false | undefined];

/** Render a JSX element with the given attributes (false/undefined are omitted). */
export function jsx(tag: string, attrs: readonly Attr[], children?: string): string {
  const kept = attrs.filter((entry): entry is [string, string] => entry[1] !== false && entry[1] !== undefined);
  const head = kept.length > 0 ? ` ${kept.map(([name, value]) => `${name}=${value}`).join(" ")}` : "";
  if (children === undefined) return `<${tag}${head} />`;
  const body = children
    .split("\n")
    .map((line) => (line.length > 0 ? `  ${line}` : line))
    .join("\n");
  return `<${tag}${head}>\n${body}\n</${tag}>`;
}

/**
 * Render a JSX array literal for an item-list prop, e.g.
 *   items={[
 *     { id: "a", label: "A" },
 *   ]}
 */
export function jsxList(entries: readonly string[]): string {
  const lines = entries.map((entry) => `    ${entry},`).join("\n");
  return `{[\n${lines}\n  ]}`;
}

/** Join import lines and a body into a complete snippet. */
export function snippet(imports: readonly string[], body: string, extraPrelude = ""): string {
  const parts = [imports.join("\n")];
  if (extraPrelude) parts.push(extraPrelude);
  parts.push(body);
  return parts.join("\n\n");
}

/** Shared import line for a brick component. */
export function importBrick(name: string, brick: string): string {
  return `import { ${name} } from "@brickbay/bricks-react/${brick}";`;
}
