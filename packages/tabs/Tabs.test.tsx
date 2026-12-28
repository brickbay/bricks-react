import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Tabs } from "./Tabs.tsx";
import type { TabItem } from "./Tabs.tsx";

const items: TabItem[] = [
  { id: "account", label: "Account", content: <p>Account panel</p> },
  { id: "billing", label: "Billing", content: <p>Billing panel</p> },
  { id: "team", label: "Team", content: <p>Team panel</p> },
];

function setup(props: Partial<Parameters<typeof Tabs>[0]> = {}) {
  return render(<Tabs id="settings" items={items} {...props} />);
}

test("tabs renders tablist, tabs and panels with contract ids and ARIA", () => {
  const { container } = setup();
  const root = container.querySelector(".bb-tabs")!;
  assert.equal(root.getAttribute("id"), "settings");
  assert.equal(root.getAttribute("data-bb-activation"), "automatic");
  assert.equal(root.getAttribute("data-bb-orientation"), "horizontal");
  const list = root.querySelector(".bb-tabs__list")!;
  assert.equal(list.getAttribute("role"), "tablist");
  assert.equal(list.getAttribute("aria-orientation"), "horizontal");
  const tabs = root.querySelectorAll('[role="tab"]');
  assert.equal(tabs.length, 3);
  const first = tabs[0]!;
  assert.equal(first.getAttribute("id"), "settings-tab-account");
  assert.equal(first.getAttribute("aria-selected"), "true");
  assert.equal(first.getAttribute("aria-controls"), "settings-panel-account");
  assert.equal(first.getAttribute("tabindex"), "0");
  assert.equal(first.getAttribute("type"), "button");
  assert.equal(tabs[1]!.getAttribute("aria-selected"), "false");
  assert.equal(tabs[1]!.getAttribute("tabindex"), "-1");
  const panels = root.querySelectorAll('[role="tabpanel"]');
  assert.equal(panels.length, 3);
  assert.equal(panels[0]!.getAttribute("id"), "settings-panel-account");
  assert.equal(panels[0]!.getAttribute("aria-labelledby"), "settings-tab-account");
  assert.equal(panels[0]!.getAttribute("tabindex"), "0");
  assert.equal(panels[0]!.hasAttribute("hidden"), false);
  assert.equal(panels[1]!.hasAttribute("hidden"), true);
  assert.equal(panels[1]!.textContent, "Billing panel");
});

test("clicking a tab selects it and fires onSelectedChange", async () => {
  const changes: string[] = [];
  const { container } = setup({ onSelectedChange: (id) => changes.push(id) });
  const tabs = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  fireEvent.click(tabs[1]!);
  await waitFor(() => assert.equal(tabs[1]!.getAttribute("aria-selected"), "true"));
  assert.equal(tabs[0]!.getAttribute("aria-selected"), "false");
  assert.equal(container.querySelector("#settings-panel-billing")!.hasAttribute("hidden"), false);
  assert.equal(container.querySelector("#settings-panel-account")!.hasAttribute("hidden"), true);
  assert.deepEqual(changes, ["billing"]);
});

test("automatic activation selects the next tab on ArrowRight and wraps with End/Home", async () => {
  const { container } = setup();
  const tabs = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  fireEvent.keyDown(tabs[0]!, { key: "ArrowRight" });
  await waitFor(() => assert.equal(tabs[1]!.getAttribute("aria-selected"), "true"));
  assert.equal((document.activeElement as HTMLElement | null)?.id, "settings-tab-billing");
  fireEvent.keyDown(tabs[1]!, { key: "End" });
  await waitFor(() => assert.equal(tabs[2]!.getAttribute("aria-selected"), "true"));
  fireEvent.keyDown(tabs[2]!, { key: "ArrowRight" });
  await waitFor(() => assert.equal(tabs[0]!.getAttribute("aria-selected"), "true"));
  fireEvent.keyDown(tabs[0]!, { key: "ArrowLeft" });
  await waitFor(() => assert.equal(tabs[2]!.getAttribute("aria-selected"), "true"));
  fireEvent.keyDown(tabs[2]!, { key: "Home" });
  await waitFor(() => assert.equal(tabs[0]!.getAttribute("aria-selected"), "true"));
});

test("manual activation moves focus without selecting until Enter", async () => {
  const { container } = setup({ activation: "manual" });
  const root = container.querySelector(".bb-tabs")!;
  assert.equal(root.getAttribute("data-bb-activation"), "manual");
  const tabs = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  fireEvent.keyDown(tabs[0]!, { key: "ArrowRight" });
  await waitFor(() => assert.equal(tabs[1]!.getAttribute("tabindex"), "0"));
  assert.equal(tabs[1]!.getAttribute("aria-selected"), "false");
  assert.equal(tabs[0]!.getAttribute("aria-selected"), "true");
  assert.equal((document.activeElement as HTMLElement | null)?.id, "settings-tab-billing");
  fireEvent.keyDown(tabs[1]!, { key: "Enter" });
  await waitFor(() => assert.equal(tabs[1]!.getAttribute("aria-selected"), "true"));
  assert.equal((document.activeElement as HTMLElement | null)?.id, "settings-tab-billing");
});

test("disabled tabs are skipped and not selectable", async () => {
  const withDisabled: TabItem[] = [
    items[0]!,
    { ...items[1]!, disabled: true },
    items[2]!,
  ];
  const { container } = setup({ items: withDisabled });
  const tabs = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  assert.equal(tabs[1]!.disabled, true);
  assert.equal(tabs[1]!.getAttribute("aria-disabled"), "true");
  assert.equal(tabs[1]!.getAttribute("tabindex"), "-1");
  fireEvent.keyDown(tabs[0]!, { key: "ArrowRight" });
  await waitFor(() => assert.equal(tabs[2]!.getAttribute("aria-selected"), "true"));
  assert.equal(tabs[1]!.getAttribute("aria-selected"), "false");
});

test("vertical orientation uses ArrowDown/ArrowUp and aria-orientation", async () => {
  const { container } = setup({ orientation: "vertical" });
  assert.equal(container.querySelector(".bb-tabs__list")!.getAttribute("aria-orientation"), "vertical");
  const tabs = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  fireEvent.keyDown(tabs[0]!, { key: "ArrowDown" });
  await waitFor(() => assert.equal(tabs[1]!.getAttribute("aria-selected"), "true"));
  fireEvent.keyDown(tabs[1]!, { key: "ArrowUp" });
  await waitFor(() => assert.equal(tabs[0]!.getAttribute("aria-selected"), "true"));
});

test("controlled selected prop drives the active tab", async () => {
  const { container, rerender } = setup({ selected: "team" });
  const tabs = container.querySelectorAll<HTMLButtonElement>('[role="tab"]');
  assert.equal(tabs[2]!.getAttribute("aria-selected"), "true");
  rerender(<Tabs id="settings" items={items} selected="billing" />);
  await waitFor(() => assert.equal(tabs[1]!.getAttribute("aria-selected"), "true"));
  assert.equal(tabs[2]!.getAttribute("aria-selected"), "false");
});

test("defaultSelected picks the initial tab and invalid props throw", () => {
  const { container } = setup({ defaultSelected: "billing" });
  assert.equal(container.querySelector("#settings-tab-billing")!.getAttribute("aria-selected"), "true");
  assert.throws(() => renderToStaticMarkup(<Tabs id="t" items={[]} />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Tabs id="t" items={[{ id: "a", label: "", content: null }]} />), TypeError);
  assert.throws(
    () => render(<Tabs id="t" items={[{ id: "a", label: "A", content: null }, { id: "a", label: "B", content: null }]} />),
    TypeError,
  );
});
