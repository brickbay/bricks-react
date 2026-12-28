import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Checkbox } from "./Checkbox.tsx";

test("checkbox renders labelled input with aria wiring", () => {
  const { container } = render(
    <Checkbox id="terms" label="Accept terms" describedBy="terms-hint" invalid required />,
  );
  const root = container.querySelector(".bb-checkbox--invalid");
  assert.ok(root);
  const input = container.querySelector("input.bb-checkbox__input")!;
  assert.equal(input.getAttribute("type"), "checkbox");
  assert.equal(input.getAttribute("aria-describedby"), "terms-hint");
  assert.equal(input.getAttribute("aria-invalid"), "true");
  assert.equal((input as HTMLInputElement).required, true);
  assert.equal(container.querySelector(".bb-checkbox__text")!.textContent, "Accept terms");
  assert.ok(container.querySelector('label[for="terms"]'));
});

test("checkbox falls back to default value and unchecked", () => {
  const { container } = render(<Checkbox id="c1" label="One" />);
  const input = container.querySelector("input")!;
  assert.equal(input.getAttribute("value"), "on");
  assert.equal((input as HTMLInputElement).checked, false);
  assert.equal(input.getAttribute("aria-invalid"), null);
});

test("checkbox validates id and label", () => {
  assert.throws(() => renderToStaticMarkup(<Checkbox id="bad id" label="x" />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Checkbox id="ok" label="" />), TypeError);
});
