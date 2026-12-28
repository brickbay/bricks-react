import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Switch } from "./Switch.tsx";

test("switch renders role=switch input with track and thumb", () => {
  const { container } = render(<Switch id="dark" label="Dark mode" checked />);
  const input = container.querySelector("input.bb-switch__input")!;
  assert.equal(input.getAttribute("role"), "switch");
  assert.equal(input.getAttribute("type"), "checkbox");
  assert.equal((input as HTMLInputElement).checked, true);
  const track = container.querySelector(".bb-switch__track")!;
  assert.equal(track.getAttribute("aria-hidden"), "true");
  assert.ok(track.querySelector(".bb-switch__thumb"));
  assert.equal(container.querySelector(".bb-switch__text")!.textContent, "Dark mode");
});

test("switch wires describedBy/invalid and validates label", () => {
  const { container } = render(<Switch id="s1" label="Email" invalid describedBy="s1-error" />);
  assert.ok(container.querySelector(".bb-switch--invalid"));
  assert.equal(container.querySelector("input")!.getAttribute("aria-describedby"), "s1-error");
  assert.equal(container.querySelector("input")!.getAttribute("aria-invalid"), "true");
  assert.throws(() => renderToStaticMarkup(<Switch id="s1" label="" />), TypeError);
});
