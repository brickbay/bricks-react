import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Pagination, paginationWindow } from "./Pagination.tsx";

test("pagination window collapses gaps into ellipsis entries", () => {
  assert.deepEqual(paginationWindow(5, 20, 1), [1, "ellipsis", 4, 5, 6, "ellipsis", 20]);
});

test("pagination renders nav, current page and data-page buttons", () => {
  const { container } = render(<Pagination current={2} total={5} />);
  const nav = container.querySelector("nav.bb-pagination")!;
  assert.equal(nav.getAttribute("aria-label"), "Pagination");
  const current = container.querySelector(".bb-pagination__current")!;
  assert.equal(current.getAttribute("aria-current"), "page");
  assert.equal(current.textContent, "2");
  assert.equal(current.tagName, "SPAN");
  const prev = container.querySelector('button.bb-pagination__edge[data-page="1"]')!;
  assert.equal(prev.getAttribute("aria-label"), "Previous");
  const next = container.querySelector('button.bb-pagination__edge[data-page="3"]')!;
  assert.equal(next.getAttribute("aria-label"), "Next");
  assert.equal(next.className.includes("bb-pagination__edge"), true);
});

test("pagination renders links when hrefFor is provided", () => {
  const { container } = render(
    <Pagination current={1} total={3} hrefFor={(page) => `/items?page=${page}`} />,
  );
  const next = container.querySelector('a[rel="next"]')!;
  assert.equal(next.getAttribute("href"), "/items?page=2");
  assert.equal(container.querySelector('span[aria-disabled="true"]')!.textContent, "Previous");
});

test("pagination validates ranges and hrefFor output", () => {
  assert.throws(() => renderToStaticMarkup(<Pagination current={0} total={5} />), RangeError);
  assert.throws(() => renderToStaticMarkup(<Pagination current={2} total={1} />), RangeError);
  assert.throws(
    () => render(<Pagination current={1} total={3} hrefFor={() => "javascript:alert(1)"} />),
    TypeError,
  );
});
