import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { List } from "./List.tsx";

test("list renders ul by default", () => {
  const { container } = render(<List items={["a", "b"]} />);
  assert.ok(container.querySelector("ul.bb-list"));
  assert.equal(container.querySelectorAll("li.bb-list__item").length, 2);
});

test("ordered list adds modifier and empty items render fallback", () => {
  const { container } = render(<List items={[1, 2]} ordered />);
  assert.ok(container.querySelector("ol.bb-list--ordered"));
  const empty = render(<List items={[]} empty="Nothing" />);
  assert.equal(empty.container.querySelector("p.bb-list__empty")!.textContent, "Nothing");
});

test("list validates items", () => {
  assert.throws(() => renderToStaticMarkup(<List items={[true] as never} />), TypeError);
});
