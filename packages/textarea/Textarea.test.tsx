import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Textarea } from "./Textarea.tsx";

test("textarea renders value, rows and aria wiring", () => {
  const { container } = render(
    <Textarea id="bio" value="Hello" rows={6} invalid describedBy="bio-error" placeholder="Bio" />,
  );
  const ta = container.querySelector("textarea.bb-textarea--invalid")! as HTMLTextAreaElement;
  assert.equal(ta.value, "Hello");
  assert.equal(ta.getAttribute("rows"), "6");
  assert.equal(ta.getAttribute("placeholder"), "Bio");
  assert.equal(ta.getAttribute("aria-invalid"), "true");
  assert.equal(ta.getAttribute("aria-describedby"), "bio-error");
});

test("textarea validates rows", () => {
  assert.throws(() => renderToStaticMarkup(<Textarea id="bio" rows={0} />), RangeError);
  assert.throws(() => renderToStaticMarkup(<Textarea id="bad id" />), TypeError);
});
