import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { EmptyState } from "./EmptyState.tsx";

test("empty state renders title, description, icon and actions", () => {
  const { container } = render(
    <EmptyState
      title="No results"
      description="Try another search."
      iconName="search"
      actions={<button type="button">Clear</button>}
    />,
  );
  const root = container.querySelector(".bb-empty-state");
  assert.ok(root);
  assert.ok(root!.querySelector(".bb-empty-state__icon svg.bb-icon"));
  assert.equal(root!.querySelector(".bb-empty-state__title")!.textContent, "No results");
  assert.equal(root!.querySelector(".bb-empty-state__description")!.textContent, "Try another search.");
  assert.equal(root!.querySelector(".bb-empty-state__actions button")!.textContent, "Clear");
});

test("empty state omits optional parts and validates title/icon", () => {
  const { container } = render(<EmptyState title="Nothing" />);
  assert.equal(container.querySelector(".bb-empty-state__description"), null);
  assert.equal(container.querySelector(".bb-empty-state__icon"), null);
  assert.throws(() => renderToStaticMarkup(<EmptyState title=" " />), TypeError);
  assert.throws(() => renderToStaticMarkup(<EmptyState title="x" iconName="nope" />), RangeError);
});
