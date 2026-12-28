import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Tooltip } from "./Tooltip.tsx";

test("tooltip trigger uses aria-describedby pointing at tooltip content", () => {
  const { container } = render(
    <Tooltip id="help-tip" label="More information" side="bottom">
      <button type="button">?</button>
    </Tooltip>,
  );
  const root = container.querySelector(".bb-tooltip")!;
  assert.equal(root.getAttribute("id"), "help-tip");
  const trigger = root.querySelector(".bb-tooltip__trigger")!;
  assert.equal(trigger.getAttribute("tabindex"), "0");
  assert.equal(trigger.getAttribute("aria-describedby"), "help-tip-content");
  const content = root.querySelector(".bb-tooltip__content")!;
  assert.equal(content.getAttribute("role"), "tooltip");
  assert.equal(content.getAttribute("id"), "help-tip-content");
  assert.ok(content.className.includes("bb-tooltip__content--bottom"));
  assert.equal(content.textContent, "More information");
  assert.equal(trigger.querySelector("button")!.textContent, "?");
});

test("tooltip validates id and label", () => {
  assert.throws(() => renderToStaticMarkup(<Tooltip id="bad id" label="x">t</Tooltip>), TypeError);
  assert.throws(() => renderToStaticMarkup(<Tooltip id="ok" label=" ">t</Tooltip>), TypeError);
});
