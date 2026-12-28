import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Drawer } from "./Drawer.tsx";

test("drawer renders side modifier and native dialog wiring", () => {
  const { container } = render(
    <Drawer id="filters" title="Filters" side="left" footer={<button type="button">Apply</button>}>
      <p>Filter panel</p>
    </Drawer>,
  );
  const dialog = container.querySelector("dialog.bb-drawer--left")!;
  assert.equal(dialog.getAttribute("id"), "filters");
  assert.equal(dialog.getAttribute("aria-labelledby"), "filters-title");
  assert.equal(dialog.querySelector("h2.bb-drawer__title")!.textContent, "Filters");
  assert.equal(dialog.querySelector(".bb-drawer__body")!.textContent, "Filter panel");
  const close = dialog.querySelector("button.bb-drawer__close")!;
  assert.equal(close.getAttribute("aria-label"), "Close");
  assert.ok(close.closest("form.bb-drawer__close-form"));
  assert.equal(dialog.querySelector(".bb-drawer__footer button")!.textContent, "Apply");
});

test("drawer opens with defaultOpen and closes through the close button", async () => {
  const calls: boolean[] = [];
  const { container } = render(
    <Drawer id="cart" title="Cart" defaultOpen onOpenChange={(open) => calls.push(open)}>
      Items
    </Drawer>,
  );
  const dialog = container.querySelector("dialog")! as HTMLDialogElement;
  assert.equal(dialog.open, true);
  fireEvent.click(dialog.querySelector("button.bb-drawer__close")!);
  await waitFor(() => assert.equal(dialog.open, false));
  assert.deepEqual(calls, [false]);
});

test("drawer validates side and options", () => {
  assert.throws(() => renderToStaticMarkup(<Drawer id="d" title="t" side={"diagonal" as never}>x</Drawer>), RangeError);
  assert.throws(() => renderToStaticMarkup(<Drawer id="bad id" title="t">x</Drawer>), TypeError);
  assert.throws(() => renderToStaticMarkup(<Drawer id="d" title="">x</Drawer>), TypeError);
});
