import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Progress } from "./Progress.tsx";

test("progress renders native progressbar with clamped value", () => {
  const { container } = render(<Progress label="Upload" value={120} max={100} showValue />);
  const bar = container.querySelector("progress.bb-progress__bar")!;
  assert.equal(bar.getAttribute("value"), "100");
  assert.equal(bar.getAttribute("max"), "100");
  assert.equal(bar.getAttribute("aria-label"), "Upload");
  assert.equal(container.querySelector(".bb-progress__value")!.textContent, "100%");
  assert.equal(container.querySelector(".bb-progress__label")!.textContent, "Upload");
});

test("indeterminate progress omits value/max", () => {
  const { container } = render(<Progress label="Loading" indeterminate />);
  const bar = container.querySelector(".bb-progress__bar--indeterminate")!;
  assert.equal(bar.getAttribute("value"), null);
  assert.equal(bar.getAttribute("max"), null);
});

test("progress validates label, max and value", () => {
  assert.throws(() => renderToStaticMarkup(<Progress label=" " value={1} />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Progress label="x" value={1} max={0} />), RangeError);
  assert.throws(() => renderToStaticMarkup(<Progress label="x" />), TypeError);
});
