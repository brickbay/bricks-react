import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Popover } from "./Popover.tsx";

test("popover markup matches contract and starts hidden", () => {
  const { container } = render(
    <Popover id="filters" trigger="Filters" side="top" align="end">
      <p>Filter controls</p>
    </Popover>,
  );
  const root = container.querySelector(".bb-popover")!;
  assert.equal(root.getAttribute("id"), "filters");
  const trigger = root.querySelector("button.bb-popover__trigger")!;
  assert.equal(trigger.getAttribute("aria-haspopup"), "dialog");
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  assert.equal(trigger.getAttribute("aria-controls"), "filters-content");
  assert.equal(trigger.textContent, "Filters");
  const content = root.querySelector(".bb-popover__content")!;
  assert.equal(content.getAttribute("id"), "filters-content");
  assert.equal(content.getAttribute("role"), "dialog");
  assert.equal(content.getAttribute("aria-labelledby"), "filters-trigger");
  assert.ok(content.className.includes("bb-popover__content--top"));
  assert.ok(content.className.includes("bb-popover__content--end"));
  assert.equal(content.hasAttribute("hidden"), true);
});

test("trigger toggles the popover open and closed", async () => {
  const calls: boolean[] = [];
  const { container } = render(
    <Popover id="p1" trigger="Open" onOpenChange={(open) => calls.push(open)}>
      Content
    </Popover>,
  );
  const trigger = container.querySelector("button.bb-popover__trigger")!;
  const content = container.querySelector(".bb-popover__content")!;
  fireEvent.click(trigger);
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "true"));
  assert.equal(content.hasAttribute("hidden"), false);
  fireEvent.click(trigger);
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "false"));
  assert.equal(content.hasAttribute("hidden"), true);
  assert.deepEqual(calls, [true, false]);
});

test("Escape closes the popover", async () => {
  const { container } = render(
    <Popover id="p2" trigger="Open" defaultOpen>
      Content
    </Popover>,
  );
  const trigger = container.querySelector("button.bb-popover__trigger")!;
  assert.equal(trigger.getAttribute("aria-expanded"), "true");
  fireEvent.keyDown(container.querySelector(".bb-popover__content")!, { key: "Escape" });
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "false"));
});

test("outside mousedown closes the popover", async () => {
  const { container } = render(
    <Popover id="p3" trigger="Open" defaultOpen>
      Content
    </Popover>,
  );
  const trigger = container.querySelector("button.bb-popover__trigger")!;
  fireEvent.mouseDown(document.body);
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "false"));
});

test("popover validates options", () => {
  assert.throws(() => renderToStaticMarkup(<Popover id="bad id" trigger="T">x</Popover>), TypeError);
  assert.throws(() => renderToStaticMarkup(<Popover id="p" trigger=" ">x</Popover>), TypeError);
  assert.throws(() => renderToStaticMarkup(<Popover id="p" trigger="T" side={"middle" as never}>x</Popover>), RangeError);
});
