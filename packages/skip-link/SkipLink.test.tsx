import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { SkipLink } from "./SkipLink.tsx";

test("skip link renders anchor with defaults", () => {
  const { container } = render(<SkipLink />);
  const link = container.querySelector("a.bb-skip-link");
  assert.ok(link);
  assert.equal(link!.getAttribute("href"), "#main");
  assert.equal(link!.textContent, "Skip to content");
});

test("skip link validates target and label", () => {
  assert.throws(() => renderToStaticMarkup(<SkipLink target="main" />), TypeError);
  assert.throws(() => renderToStaticMarkup(<SkipLink target={"javascript:alert(1)"} />), TypeError);
  assert.throws(() => renderToStaticMarkup(<SkipLink label="" />), TypeError);
});
