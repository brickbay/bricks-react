import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { fireEvent, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Toast } from "./Toast.tsx";

test("toast renders role=status with icon, title and dismiss button", () => {
  const { container } = render(
    <Toast tone="success" title="Saved" id="save-toast">
      Changes stored.
    </Toast>,
  );
  const toast = container.querySelector(".bb-toast.bb-toast--success");
  assert.ok(toast);
  assert.equal(toast!.getAttribute("role"), "status");
  assert.equal(toast!.getAttribute("id"), "save-toast");
  assert.ok(toast!.querySelector("svg.bb-toast__icon"));
  assert.equal(toast!.querySelector(".bb-toast__title")!.textContent, "Saved");
  const close = toast!.querySelector("button.bb-toast__close")!;
  assert.equal(close.getAttribute("aria-label"), "Dismiss");
  assert.equal(close.hasAttribute("data-bb-toast-dismiss"), true);
});

test("dismiss button calls onDismiss", () => {
  let dismissed = 0;
  const { container } = render(
    <Toast onDismiss={() => { dismissed += 1; }} dismissLabel="Close alert">
      Saved
    </Toast>,
  );
  const close = container.querySelector("button.bb-toast__close")!;
  assert.equal(close.getAttribute("aria-label"), "Close alert");
  fireEvent.click(close);
  assert.equal(dismissed, 1);
});

test("danger toast uses role=alert and non-dismissible renders no button", () => {
  const { container } = render(
    <Toast tone="danger" dismissible={false}>
      Failed
    </Toast>,
  );
  assert.equal(container.querySelector(".bb-toast")!.getAttribute("role"), "alert");
  assert.equal(container.querySelector(".bb-toast__close"), null);
});

test("toast validates options", () => {
  assert.throws(() => renderToStaticMarkup(<Toast tone={"weird" as never}>x</Toast>), RangeError);
  assert.throws(() => renderToStaticMarkup(<Toast id="bad id">x</Toast>), TypeError);
  assert.throws(() => renderToStaticMarkup(<Toast dismissLabel=" ">x</Toast>), TypeError);
});
