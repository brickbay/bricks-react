import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement, useState } from "react";
import type { ReactElement } from "react";
import { Dialog } from "./Dialog.tsx";

test("dialog renders markup with title id and close form", () => {
  const { container } = render(
    <Dialog id="confirm" title="Confirm" closeLabel="Dismiss dialog" footer={<button type="button">Save</button>}>
      <p>Are you sure?</p>
    </Dialog>,
  );
  const dialog = container.querySelector("dialog.bb-dialog--md")!;
  assert.equal(dialog.getAttribute("id"), "confirm");
  assert.equal(dialog.getAttribute("aria-labelledby"), "confirm-title");
  assert.equal(dialog.querySelector("h2.bb-dialog__title")!.getAttribute("id"), "confirm-title");
  assert.equal(dialog.querySelector(".bb-dialog__body")!.textContent, "Are you sure?");
  const close = dialog.querySelector("button.bb-dialog__close")!;
  assert.equal(close.getAttribute("aria-label"), "Dismiss dialog");
  const form = close.closest("form")!;
  assert.equal(form.getAttribute("method"), "dialog");
  assert.equal(dialog.querySelector(".bb-dialog__footer button")!.textContent, "Save");
});

test("defaultOpen opens the native dialog", () => {
  const { container } = render(
    <Dialog id="open-dialog" title="Open" defaultOpen>
      Body
    </Dialog>,
  );
  const dialog = container.querySelector("dialog")! as HTMLDialogElement;
  assert.equal(dialog.open, true);
});

test("uncontrolled close button fires onOpenChange(false) and closes", async () => {
  const calls: boolean[] = [];
  const { container } = render(
    <Dialog id="close-dialog" title="Close me" defaultOpen onOpenChange={(open) => calls.push(open)}>
      Body
    </Dialog>,
  );
  const dialog = container.querySelector("dialog")! as HTMLDialogElement;
  assert.equal(dialog.open, true);
  fireEvent.click(dialog.querySelector("button.bb-dialog__close")!);
  await waitFor(() => assert.equal(dialog.open, false));
  assert.deepEqual(calls, [false]);
});

test("controlled dialog opens and closes with the open prop", () => {
  function Demo(): ReactElement {
    const [open, setOpen] = useState(false);
    return createElement(
      "div",
      null,
      createElement("button", { onClick: () => setOpen(true), "data-testid": "show" }, "Show"),
      createElement(
        Dialog,
        {
          id: "controlled",
          title: "Controlled",
          open,
          onOpenChange: (next: boolean) => setOpen(next),
          children: "Body",
        },
      ),
    );
  }
  const { container } = render(createElement(Demo));
  const dialog = container.querySelector("dialog")! as HTMLDialogElement;
  assert.equal(dialog.open, false);
  fireEvent.click(container.querySelector('[data-testid="show"]')!);
  assert.equal(dialog.open, true);
  fireEvent.click(dialog.querySelector("button.bb-dialog__close")!);
  assert.equal(dialog.open, false);
});

test("dialog validates options", () => {
  assert.throws(
    () => render(<Dialog id="bad id" title="t">x</Dialog>),
    TypeError,
  );
  assert.throws(() => renderToStaticMarkup(<Dialog id="d" title=" ">x</Dialog>), TypeError);
  assert.throws(() => renderToStaticMarkup(<Dialog id="d" title="t" size={"xl" as never}>x</Dialog>), RangeError);
  assert.throws(() => renderToStaticMarkup(<Dialog id="d" title="t" closeLabel="">x</Dialog>), TypeError);
});
