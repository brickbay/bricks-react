import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Input } from "./Input.tsx";

test("input renders text input with defaults", () => {
  const { container } = render(<Input id="email" placeholder="you@example.com" />);
  const input = container.querySelector("input.bb-input")! as HTMLInputElement;
  assert.equal(input.getAttribute("type"), "text");
  assert.equal(input.getAttribute("placeholder"), "you@example.com");
  assert.equal(input.value, "");
  assert.equal(input.getAttribute("aria-invalid"), null);
});

test("input forwards name, autocomplete, invalid and readonly", () => {
  const { container } = render(
    <Input id="name" name="fullName" autocomplete="name" invalid readonly describedBy="name-hint" required />,
  );
  const input = container.querySelector("input.bb-input--invalid")! as HTMLInputElement;
  assert.equal(input.getAttribute("name"), "fullName");
  assert.equal(input.getAttribute("autocomplete"), "name");
  assert.equal(input.getAttribute("aria-invalid"), "true");
  assert.equal(input.getAttribute("aria-describedby"), "name-hint");
  assert.equal(input.readOnly, true);
  assert.equal(input.required, true);
});

test("input validates id", () => {
  assert.throws(() => renderToStaticMarkup(<Input id="1bad" />), TypeError);
});
