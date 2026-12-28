import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { Button } from "./Button.tsx";

test("button renders label inside span with variant/size classes", () => {
  const { container } = render(createElement(Button, { label: "Save", variant: "primary", size: "sm" }));
  const button = container.querySelector("button");
  assert.ok(button);
  assert.equal(button!.getAttribute("type"), "button");
  assert.ok(button!.className.includes("bb-button--primary"));
  assert.ok(button!.className.includes("bb-button--sm"));
  assert.equal(button!.querySelector(".bb-button__label")!.textContent, "Save");
});

test("loading disables the button, sets aria-busy and renders a spinner", () => {
  const { container } = render(createElement(Button, { label: "Saving", loading: true }));
  const button = container.querySelector("button")!;
  assert.equal(button.disabled, true);
  assert.equal(button.getAttribute("aria-busy"), "true");
  const spinner = button.querySelector(".bb-button__spinner")!;
  assert.equal(spinner.getAttribute("aria-hidden"), "true");
});

test("ariaLabel is forwarded", () => {
  const { container } = render(createElement(Button, { label: "x", ariaLabel: "Close" }));
  assert.equal(container.querySelector("button")!.getAttribute("aria-label"), "Close");
});

test("button throws on invalid options", () => {
  assert.throws(() => renderToStaticMarkup(createElement(Button, { label: " " })), TypeError);
  assert.throws(() => renderToStaticMarkup(createElement(Button, { label: "x", variant: "nope" as never })), RangeError);
  assert.throws(() => renderToStaticMarkup(createElement(Button, { label: "x", size: "xl" as never })), RangeError);
});
