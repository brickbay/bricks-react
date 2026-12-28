import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Divider } from "./Divider.tsx";

test("divider renders hr by default", () => {
  const { container } = render(<Divider />);
  assert.ok(container.querySelector("hr.bb-divider"));
});

test("labelled divider uses role separator with aria-label", () => {
  const { container } = render(<Divider label="Or" />);
  const el = container.querySelector(".bb-divider--labelled");
  assert.ok(el);
  assert.equal(el!.getAttribute("role"), "separator");
  assert.equal(el!.getAttribute("aria-label"), "Or");
  const label = container.querySelector(".bb-divider__label");
  assert.equal(label!.getAttribute("aria-hidden"), "true");
});

test("divider throws on empty label", () => {
  assert.throws(() => renderToStaticMarkup(<Divider label="  " />), TypeError);
});
