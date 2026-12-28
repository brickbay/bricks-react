import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { Panel } from "./Panel.tsx";

test("panel renders heading tied to section with aria-labelledby", () => {
  const { container } = render(
    <Panel id="billing" title="Billing" footer={<button type="button">Save</button>}>
      <p>Plan details</p>
    </Panel>,
  );
  const section = container.querySelector("section.bb-panel#billing")!;
  assert.equal(section.getAttribute("aria-labelledby"), "billing-title");
  assert.equal(container.querySelector("h2.bb-panel__title")!.textContent, "Billing");
  assert.equal(container.querySelector(".bb-panel__body")!.textContent, "Plan details");
  assert.equal(container.querySelector(".bb-panel__footer button")!.textContent, "Save");
});

test("panel without title omits header and aria-labelledby", () => {
  const { container } = render(<Panel>Body</Panel>);
  const section = container.querySelector("section.bb-panel")!;
  assert.equal(section.getAttribute("aria-labelledby"), null);
  assert.equal(container.querySelector(".bb-panel__header"), null);
  assert.equal(container.querySelector(".bb-panel__footer"), null);
});

test("panel generates an id when titled without id", () => {
  const { container } = render(<Panel title="Generated">Body</Panel>);
  const section = container.querySelector("section.bb-panel")!;
  assert.ok(section.getAttribute("id"));
  assert.ok(section.getAttribute("aria-labelledby"));
});
