import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Accordion } from "./Accordion.tsx";
import type { AccordionItem } from "./Accordion.tsx";

const items: AccordionItem[] = [
  { id: "shipping", label: "Shipping", content: <p>Shipping details</p> },
  { id: "returns", label: "Returns", content: <p>Return policy</p> },
  { id: "warranty", label: "Warranty", content: <p>Warranty info</p> },
];

function setup(props: Partial<Parameters<typeof Accordion>[0]> = {}) {
  return render(<Accordion id="faq" items={items} {...props} />);
}

test("accordion renders contract markup with collapsed panels by default", () => {
  const { container } = setup();
  const root = container.querySelector(".bb-accordion")!;
  assert.equal(root.getAttribute("id"), "faq");
  assert.equal(root.getAttribute("data-bb-multiple"), "false");
  assert.equal(root.getAttribute("data-bb-collapsible"), "true");
  const triggers = root.querySelectorAll<HTMLButtonElement>(".bb-accordion__trigger");
  assert.equal(triggers.length, 3);
  assert.equal(triggers[0]!.getAttribute("id"), "faq-trigger-shipping");
  assert.equal(triggers[0]!.getAttribute("aria-expanded"), "false");
  assert.equal(triggers[0]!.getAttribute("aria-controls"), "faq-panel-shipping");
  assert.equal(triggers[0]!.getAttribute("type"), "button");
  assert.ok(triggers[0]!.closest("h3.bb-accordion__heading"));
  const panel = root.querySelector(".bb-accordion__panel")!;
  assert.equal(panel.getAttribute("id"), "faq-panel-shipping");
  assert.equal(panel.getAttribute("role"), "region");
  assert.equal(panel.getAttribute("aria-labelledby"), "faq-trigger-shipping");
  assert.equal(panel.hasAttribute("hidden"), true);
});

test("clicking a trigger toggles the panel and item modifiers", async () => {
  const changes: string[][] = [];
  const { container } = setup({ onOpenChange: (open) => changes.push(open) });
  const triggers = container.querySelectorAll<HTMLButtonElement>(".bb-accordion__trigger");
  fireEvent.click(triggers[0]!);
  await waitFor(() => assert.equal(triggers[0]!.getAttribute("aria-expanded"), "true"));
  const item = triggers[0]!.closest(".bb-accordion__item")!;
  assert.ok(item.className.includes("bb-accordion__item--open"));
  assert.equal(container.querySelector("#faq-panel-shipping")!.hasAttribute("hidden"), false);
  assert.deepEqual(changes, [["shipping"]]);
  fireEvent.click(triggers[0]!);
  await waitFor(() => assert.equal(triggers[0]!.getAttribute("aria-expanded"), "false"));
  assert.equal(container.querySelector("#faq-panel-shipping")!.hasAttribute("hidden"), true);
  assert.deepEqual(changes, [["shipping"], []]);
});

test("single mode closes the previously open item", async () => {
  const { container } = setup();
  const triggers = container.querySelectorAll<HTMLButtonElement>(".bb-accordion__trigger");
  fireEvent.click(triggers[0]!);
  await waitFor(() => assert.equal(triggers[0]!.getAttribute("aria-expanded"), "true"));
  fireEvent.click(triggers[1]!);
  await waitFor(() => assert.equal(triggers[1]!.getAttribute("aria-expanded"), "true"));
  assert.equal(triggers[0]!.getAttribute("aria-expanded"), "false");
});

test("multiple mode keeps several panels open", async () => {
  const { container } = setup({ multiple: true });
  assert.equal(container.querySelector(".bb-accordion")!.getAttribute("data-bb-multiple"), "true");
  const triggers = container.querySelectorAll<HTMLButtonElement>(".bb-accordion__trigger");
  fireEvent.click(triggers[0]!);
  await waitFor(() => assert.equal(triggers[0]!.getAttribute("aria-expanded"), "true"));
  fireEvent.click(triggers[2]!);
  await waitFor(() => assert.equal(triggers[2]!.getAttribute("aria-expanded"), "true"));
  assert.equal(triggers[0]!.getAttribute("aria-expanded"), "true");
});

test("collapsible false keeps the last open panel open", async () => {
  const { container } = setup({ collapsible: false, defaultOpen: ["shipping"] });
  assert.equal(container.querySelector(".bb-accordion")!.getAttribute("data-bb-collapsible"), "false");
  const triggers = container.querySelectorAll<HTMLButtonElement>(".bb-accordion__trigger");
  assert.equal(triggers[0]!.getAttribute("aria-expanded"), "true");
  fireEvent.click(triggers[0]!);
  await waitFor(() => assert.equal(triggers[0]!.getAttribute("aria-expanded"), "true"));
});

test("keyboard ArrowDown/ArrowUp/Home/End move focus between triggers", () => {
  const { container } = setup();
  const triggers = container.querySelectorAll<HTMLButtonElement>(".bb-accordion__trigger");
  triggers[0]!.focus();
  fireEvent.keyDown(triggers[0]!, { key: "ArrowDown" });
  assert.equal((document.activeElement as HTMLElement | null)?.id, "faq-trigger-returns");
  fireEvent.keyDown(triggers[1]!, { key: "End" });
  assert.equal((document.activeElement as HTMLElement | null)?.id, "faq-trigger-warranty");
  fireEvent.keyDown(triggers[2]!, { key: "Home" });
  assert.equal((document.activeElement as HTMLElement | null)?.id, "faq-trigger-shipping");
  fireEvent.keyDown(triggers[2]!, { key: "ArrowUp" });
  assert.equal((document.activeElement as HTMLElement | null)?.id, "faq-trigger-returns");
});

test("disabled items cannot be toggled and are skipped by keyboard navigation", async () => {
  const withDisabled: AccordionItem[] = [items[0]!, { ...items[1]!, disabled: true }, items[2]!];
  const { container } = setup({ items: withDisabled });
  const triggers = container.querySelectorAll<HTMLButtonElement>(".bb-accordion__trigger");
  assert.equal(triggers[1]!.disabled, true);
  assert.ok(triggers[1]!.closest(".bb-accordion__item--disabled"));
  triggers[0]!.focus();
  fireEvent.keyDown(triggers[0]!, { key: "ArrowDown" });
  assert.equal((document.activeElement as HTMLElement | null)?.id, "faq-trigger-warranty");
  fireEvent.click(triggers[1]!);
  await waitFor(() => assert.equal(triggers[1]!.getAttribute("aria-expanded"), "false"));
});

test("controlled open prop drives expanded state", async () => {
  const { container, rerender } = setup({ open: ["returns"] });
  const triggers = container.querySelectorAll<HTMLButtonElement>(".bb-accordion__trigger");
  assert.equal(triggers[1]!.getAttribute("aria-expanded"), "true");
  assert.equal(triggers[0]!.getAttribute("aria-expanded"), "false");
  rerender(<Accordion id="faq" items={items} open={["warranty"]} />);
  await waitFor(() => assert.equal(triggers[2]!.getAttribute("aria-expanded"), "true"));
  assert.equal(triggers[1]!.getAttribute("aria-expanded"), "false");
});

test("accordion validates items and open ids", () => {
  assert.throws(() => renderToStaticMarkup(<Accordion id="a" items={[]} />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Accordion id="a" items={items} open={["unknown"]} />), RangeError);
  assert.throws(() => renderToStaticMarkup(<Accordion id="bad id" items={items} />), TypeError);
});
