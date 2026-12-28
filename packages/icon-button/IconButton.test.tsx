import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { IconButton } from "./IconButton.tsx";

test("icon button renders accessible label and inline icon", () => {
  const { container } = render(<IconButton icon="search" label="Search" variant="ghost" size="lg" />);
  const button = container.querySelector("button.bb-icon-button--ghost.bb-icon-button--lg");
  assert.ok(button);
  assert.equal(button!.getAttribute("aria-label"), "Search");
  assert.equal(button!.getAttribute("aria-pressed"), null);
  const svg = button!.querySelector("svg.bb-icon");
  assert.ok(svg);
  assert.equal(svg!.getAttribute("aria-hidden"), "true");
  assert.equal(svg!.getAttribute("width"), "20");
});

test("icon button supports pressed state and loading", () => {
  const { container } = render(<IconButton icon="check" label="Done" pressed />);
  assert.equal(container.querySelector("button")!.getAttribute("aria-pressed"), "true");
  const loading = render(<IconButton icon="check" label="Done" loading />);
  const button = loading.container.querySelector("button")!;
  assert.equal(button.disabled, true);
  assert.ok(button.querySelector(".bb-icon-button__spinner"));
  assert.equal(button.getAttribute("aria-busy"), "true");
});

test("icon button rejects unknown icons", () => {
  assert.throws(() => renderToStaticMarkup(<IconButton icon="nope" label="x" />), RangeError);
  assert.throws(() => renderToStaticMarkup(<IconButton icon="" label="x" />), TypeError);
});
