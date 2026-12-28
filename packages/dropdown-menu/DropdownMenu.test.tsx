import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { DropdownMenu } from "./DropdownMenu.tsx";
import type { DropdownMenuItem } from "./DropdownMenu.tsx";

const items: DropdownMenuItem[] = [
  { id: "edit", label: "Edit" },
  { id: "duplicate", label: "Duplicate" },
  { id: "delete", label: "Delete", danger: true, separatorBefore: true },
];

function setup(props: Partial<Parameters<typeof DropdownMenu>[0]> = {}) {
  return render(<DropdownMenu id="row-actions" trigger="Actions" items={items} {...props} />);
}

test("dropdown renders trigger and hidden menu with contract ARIA", () => {
  const { container } = setup();
  const root = container.querySelector(".bb-dropdown")!;
  assert.equal(root.getAttribute("id"), "row-actions");
  const trigger = root.querySelector("button.bb-dropdown__trigger")!;
  assert.equal(trigger.getAttribute("id"), "row-actions-trigger");
  assert.equal(trigger.getAttribute("aria-haspopup"), "menu");
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  assert.equal(trigger.getAttribute("aria-controls"), "row-actions-menu");
  const menu = root.querySelector('[role="menu"]')!;
  assert.equal(menu.getAttribute("id"), "row-actions-menu");
  assert.equal(menu.getAttribute("aria-labelledby"), "row-actions-trigger");
  assert.equal(menu.hasAttribute("hidden"), true);
  assert.ok(menu.className.includes("bb-dropdown__menu--start"));
  const menuItems = menu.querySelectorAll('[role="menuitem"]');
  assert.equal(menuItems.length, 3);
  assert.equal(menuItems[0]!.getAttribute("id"), "row-actions-item-edit");
  assert.equal(menuItems[0]!.getAttribute("tabindex"), "-1");
  assert.equal(menuItems[2]!.className.includes("bb-dropdown__item--danger"), true);
  assert.ok(menu.querySelector(".bb-dropdown__separator[role='separator']"));
});

test("clicking the trigger opens the menu and focuses the first item", async () => {
  const { container } = setup();
  const trigger = container.querySelector<HTMLButtonElement>(".bb-dropdown__trigger")!;
  const menu = container.querySelector('[role="menu"]')!;
  fireEvent.click(trigger);
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "true"));
  assert.equal(menu.hasAttribute("hidden"), false);
  const first = container.querySelector<HTMLButtonElement>("#row-actions-item-edit")!;
  await waitFor(() => assert.equal((document.activeElement as HTMLElement | null)?.id, "row-actions-item-edit"));
});

test("ArrowDown moves active item and Enter selects then closes", async () => {
  const selected: string[] = [];
  const openChanges: boolean[] = [];
  const { container } = setup({
    onSelect: (id) => selected.push(id),
    onOpenChange: (open) => openChanges.push(open),
  });
  const trigger = container.querySelector<HTMLButtonElement>(".bb-dropdown__trigger")!;
  fireEvent.click(trigger);
  const menu = container.querySelector('[role="menu"]')!;
  const second = container.querySelector<HTMLButtonElement>("#row-actions-item-duplicate")!;
  fireEvent.keyDown(menu, { key: "ArrowDown" });
  await waitFor(() => assert.equal((document.activeElement as HTMLElement | null)?.id, "row-actions-item-duplicate"));
  fireEvent.keyDown(menu, { key: "Enter" });
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "false"));
  assert.deepEqual(selected, ["duplicate"]);
  assert.equal(openChanges[0], true);
  assert.equal(openChanges[openChanges.length - 1], false);
  await waitFor(() => assert.equal((document.activeElement as HTMLElement | null)?.id, "row-actions-trigger"));
});

test("clicking a menu item selects it", async () => {
  const selected: string[] = [];
  const { container } = setup({ onSelect: (id) => selected.push(id) });
  fireEvent.click(container.querySelector(".bb-dropdown__trigger")!);
  const deleteItem = container.querySelector<HTMLButtonElement>("#row-actions-item-delete")!;
  await waitFor(() => assert.equal(deleteItem.hasAttribute("disabled"), false));
  fireEvent.click(deleteItem);
  await waitFor(() => assert.equal(selected.length, 1));
  assert.deepEqual(selected, ["delete"]);
});

test("Escape closes the menu and returns focus to the trigger", async () => {
  const { container } = setup();
  const trigger = container.querySelector<HTMLButtonElement>(".bb-dropdown__trigger")!;
  fireEvent.click(trigger);
  const menu = container.querySelector('[role="menu"]')!;
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "true"));
  fireEvent.keyDown(menu, { key: "Escape" });
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "false"));
  await waitFor(() => assert.equal((document.activeElement as HTMLElement | null)?.id, "row-actions-trigger"));
});

test("outside mousedown closes the menu", async () => {
  const { container } = setup({ defaultOpen: true });
  const trigger = container.querySelector<HTMLButtonElement>(".bb-dropdown__trigger")!;
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "true"));
  fireEvent.mouseDown(document.body);
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "false"));
});

test("disabled items are marked and cannot be selected", async () => {
  const selected: string[] = [];
  const withDisabled: DropdownMenuItem[] = [items[0]!, { id: "locked", label: "Locked", disabled: true }, items[2]!];
  const { container } = setup({ items: withDisabled, onSelect: (id) => selected.push(id) });
  const trigger = container.querySelector<HTMLButtonElement>(".bb-dropdown__trigger")!;
  fireEvent.click(trigger);
  const locked = container.querySelector<HTMLButtonElement>("#row-actions-item-locked")!;
  assert.equal(locked.disabled, true);
  assert.equal(locked.getAttribute("aria-disabled"), "true");
  const menu = container.querySelector('[role="menu"]')!;
  fireEvent.keyDown(menu, { key: "End" });
  const last = container.querySelector<HTMLButtonElement>("#row-actions-item-delete")!;
  await waitFor(() => assert.equal((document.activeElement as HTMLElement | null)?.id, "row-actions-item-delete"));
  fireEvent.click(locked);
  assert.deepEqual(selected, []);
});

test("controlled open prop drives the menu", async () => {
  const { container, rerender } = setup({ open: true });
  const trigger = container.querySelector<HTMLButtonElement>(".bb-dropdown__trigger")!;
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "true"));
  rerender(<DropdownMenu id="row-actions" trigger="Actions" items={items} open={false} />);
  await waitFor(() => assert.equal(trigger.getAttribute("aria-expanded"), "false"));
});

test("dropdown validates options", () => {
  assert.throws(() => renderToStaticMarkup(<DropdownMenu id="bad id" trigger="T" items={items} />), TypeError);
  assert.throws(() => renderToStaticMarkup(<DropdownMenu id="d" trigger="T" items={[]} />), TypeError);
  assert.throws(() => renderToStaticMarkup(<DropdownMenu id="d" trigger="T" items={[{ id: "a", label: "A" }, { id: "a", label: "B" }]} />), TypeError);
  assert.throws(() => renderToStaticMarkup(<DropdownMenu id="d" trigger="T" items={items} align={"center" as never} />), RangeError);
});
