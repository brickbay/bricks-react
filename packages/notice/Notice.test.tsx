import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Notice } from "./Notice.tsx";

test("notice renders tone class, icon and status role", () => {
  const { container } = render(
    <Notice tone="success" title="Saved">
      <p>All changes stored.</p>
    </Notice>,
  );
  const notice = container.querySelector(".bb-notice--success");
  assert.ok(notice);
  assert.equal(notice!.getAttribute("role"), "status");
  assert.ok(notice!.querySelector("svg.bb-notice__icon"));
  assert.equal(notice!.querySelector(".bb-notice__title")!.textContent, "Saved");
  assert.equal(notice!.querySelector(".bb-notice__body")!.textContent, "All changes stored.");
});

test("warning and danger notices use role=alert", () => {
  const { container } = render(<Notice tone="danger">Failed</Notice>);
  assert.equal(container.querySelector(".bb-notice")!.getAttribute("role"), "alert");
  assert.equal(container.querySelector(".bb-notice__title"), null);
});

test("notice validates tone and title", () => {
  assert.throws(() => renderToStaticMarkup(<Notice tone={"nope" as never}>x</Notice>), RangeError);
  assert.throws(() => renderToStaticMarkup(<Notice title=" ">x</Notice>), TypeError);
});
