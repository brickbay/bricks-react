import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Radio } from "./Radio.tsx";

test("radio renders labelled input with name and value", () => {
  const { container } = render(<Radio id="plan-pro" name="plan" value="pro" label="Pro" checked />);
  const input = container.querySelector("input.bb-radio__input")!;
  assert.equal(input.getAttribute("type"), "radio");
  assert.equal(input.getAttribute("name"), "plan");
  assert.equal(input.getAttribute("value"), "pro");
  assert.equal((input as HTMLInputElement).checked, true);
  assert.equal(container.querySelector(".bb-radio__text")!.textContent, "Pro");
  assert.ok(container.querySelector('label.bb-radio__label[for="plan-pro"]'));
});

test("radio marks invalid state", () => {
  const { container } = render(<Radio id="r1" name="n" label="L" invalid describedBy="hint" />);
  assert.ok(container.querySelector(".bb-radio--invalid"));
  assert.equal(container.querySelector("input")!.getAttribute("aria-invalid"), "true");
  assert.equal(container.querySelector("input")!.getAttribute("aria-describedby"), "hint");
});

test("radio validates required options", () => {
  assert.throws(() => renderToStaticMarkup(<Radio id="r1" name="" label="L" />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Radio id="r1" name="n" label=" " />), TypeError);
});
