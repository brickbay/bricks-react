import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Avatar } from "./Avatar.tsx";

test("avatar with image renders img with alt", () => {
  const { container } = render(
    <Avatar src="/ada.png" alt="Ada Lovelace" size="lg" status="online" />,
  );
  const root = container.querySelector(".bb-avatar.bb-avatar--lg")!;
  assert.equal(root.getAttribute("data-bb-status"), "online");
  const img = root.querySelector("img.bb-avatar__image")!;
  assert.equal(img.getAttribute("src"), "/ada.png");
  assert.equal(img.getAttribute("alt"), "Ada Lovelace");
  const status = root.querySelector(".bb-avatar__status--online")!;
  assert.equal(status.getAttribute("aria-label"), "online");
});

test("fallback avatar derives initials with role img", () => {
  const { container } = render(<Avatar name="ada lovelace" status="busy" />);
  const fallback = container.querySelector(".bb-avatar__fallback")!;
  assert.equal(fallback.getAttribute("role"), "img");
  assert.equal(fallback.getAttribute("aria-label"), "ada lovelace");
  assert.equal(fallback.textContent, "AL");
});

test("avatar validates options", () => {
  assert.throws(() => renderToStaticMarkup(<Avatar src="/x.png" />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Avatar />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Avatar name="Ada" size={"xl" as never} />), RangeError);
  assert.throws(() => renderToStaticMarkup(<Avatar name="Ada" status={"invisible" as never} />), RangeError);
});
