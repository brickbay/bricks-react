import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { TextLink } from "./TextLink.tsx";

test("text link renders anchor with children", () => {
  const { container } = render(<TextLink href="/docs">Docs</TextLink>);
  const link = container.querySelector("a.bb-text-link");
  assert.ok(link);
  assert.equal(link!.getAttribute("href"), "/docs");
  assert.equal(link!.textContent, "Docs");
});

test("external links get rel/target and current page gets aria-current", () => {
  const { container } = render(
    <TextLink href="https://example.com" external current variant="subtle">
      Out
    </TextLink>,
  );
  const link = container.querySelector("a.bb-text-link--subtle");
  assert.ok(link);
  assert.equal(link!.getAttribute("target"), "_blank");
  assert.equal(link!.getAttribute("rel"), "noopener noreferrer");
  assert.equal(link!.getAttribute("aria-current"), "page");
});

test("text link rejects script URLs and control characters", () => {
  assert.throws(() => renderToStaticMarkup(<TextLink href="javascript:alert(1)">x</TextLink>), TypeError);
  assert.throws(() => renderToStaticMarkup(<TextLink href={`/a${String.fromCharCode(0)}b`}>x</TextLink>), TypeError);
});
