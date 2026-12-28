import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Skeleton } from "./Skeleton.tsx";

test("skeleton renders a group hidden from a11y tree", () => {
  const { container } = render(<Skeleton />);
  const group = container.querySelector(".bb-skeleton-group");
  assert.ok(group);
  assert.equal(group!.getAttribute("aria-hidden"), "true");
  assert.ok(group!.querySelector(".bb-skeleton--text"));
});

test("skeleton supports lines and last-line width", () => {
  const { container } = render(<Skeleton lines={3} />);
  const bars = container.querySelectorAll(".bb-skeleton");
  assert.equal(bars.length, 3);
  const last = bars[2]! as HTMLElement;
  assert.equal(last.style.width, "60%");
});

test("skeleton validates variant and dimensions", () => {
  assert.throws(() => renderToStaticMarkup(<Skeleton variant={"wave" as never} />), RangeError);
  assert.throws(() => renderToStaticMarkup(<Skeleton lines={0} />), RangeError);
  assert.throws(() => renderToStaticMarkup(<Skeleton width={"10px "} />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Skeleton width={"auto"} />), TypeError);
});
