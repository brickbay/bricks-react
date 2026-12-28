import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Breadcrumb } from "./Breadcrumb.tsx";

test("breadcrumb renders nav with list and separators", () => {
  const { container } = render(
    <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Docs", href: "/docs" }, { label: "Intro" }]} />,
  );
  const nav = container.querySelector("nav.bb-breadcrumb");
  assert.equal(nav!.getAttribute("aria-label"), "Breadcrumb");
  assert.equal(container.querySelectorAll("li.bb-breadcrumb__item").length, 3);
  const current = container.querySelectorAll(".bb-breadcrumb__current");
  assert.equal(current.length, 1);
  assert.equal(current[0]!.getAttribute("aria-current"), "page");
  assert.equal(container.querySelectorAll(".bb-breadcrumb__separator").length, 2);
});

test("breadcrumb validates hrefs", () => {
  assert.throws(
    () => render(<Breadcrumb items={[{ label: "Bad", href: "javascript:1" }]} />),
    TypeError,
  );
  assert.throws(() => renderToStaticMarkup(<Breadcrumb items={[]} />), TypeError);
});
