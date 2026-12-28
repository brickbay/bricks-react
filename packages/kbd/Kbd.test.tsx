import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Kbd } from "./Kbd.tsx";

test("kbd splits a string into keys with plus separators", () => {
  const { container } = render(<Kbd keys="Ctrl+K" />);
  const keys = container.querySelectorAll("kbd.bb-kbd");
  assert.equal(keys.length, 2);
  const plus = container.querySelector(".bb-kbd__plus");
  assert.ok(plus);
  assert.equal(plus!.getAttribute("aria-hidden"), "true");
});

test("kbd accepts an array of keys", () => {
  const { container } = render(<Kbd keys={["Shift", "Tab"]} className="group" />);
  assert.equal(container.querySelectorAll("kbd.bb-kbd").length, 2);
  assert.ok(container.querySelector(".bb-kbd-group.group"));
});

test("kbd throws on empty keys", () => {
  assert.throws(() => renderToStaticMarkup(<Kbd keys="" />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Kbd keys={[""]} />), TypeError);
});
