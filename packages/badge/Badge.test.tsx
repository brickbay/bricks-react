import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Badge } from "./Badge.tsx";

test("badge renders label with tone class", () => {
  const { container } = render(<Badge label="Beta" tone="success" />);
  const badge = container.querySelector(".bb-badge");
  assert.ok(badge);
  assert.ok(badge!.className.includes("bb-badge--success"));
  assert.equal(badge!.textContent, "Beta");
});

test("badge defaults to neutral tone and keeps className", () => {
  const { container } = render(<Badge label="Draft" className="extra" />);
  const badge = container.querySelector(".bb-badge--neutral.extra");
  assert.ok(badge);
});

test("badge throws on empty label or unknown tone", () => {
  assert.throws(() => renderToStaticMarkup(<Badge label="  " />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Badge label="x" tone={"urgent" as never} />), RangeError);
});
