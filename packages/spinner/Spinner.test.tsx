import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Spinner } from "./Spinner.tsx";

test("spinner is decorative without label", () => {
  const { container } = render(<Spinner />);
  const spinner = container.querySelector(".bb-spinner");
  assert.ok(spinner);
  assert.equal(spinner!.getAttribute("aria-hidden"), "true");
  assert.ok(spinner!.querySelector(".bb-spinner__ring"));
});

test("spinner with label is a status region", () => {
  const { container } = render(<Spinner label="Loading" size="lg" />);
  const spinner = container.querySelector(".bb-spinner--lg");
  assert.ok(spinner);
  assert.equal(spinner!.getAttribute("role"), "status");
  assert.equal(spinner!.querySelector(".bb-visually-hidden")!.textContent, "Loading");
});

test("spinner throws on unknown size", () => {
  assert.throws(() => renderToStaticMarkup(<Spinner size={"xl" as never} />), RangeError);
});
