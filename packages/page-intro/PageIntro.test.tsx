import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { PageIntro } from "./PageIntro.tsx";

test("page intro renders h1, description and actions", () => {
  const { container } = render(
    <PageIntro
      title="Projects"
      description="All of your projects."
      actions={<button type="button">New</button>}
    />,
  );
  const header = container.querySelector("header.bb-page-intro");
  assert.ok(header);
  assert.equal(header!.querySelector("h1.bb-page-intro__title")!.textContent, "Projects");
  assert.equal(header!.querySelector(".bb-page-intro__description")!.textContent, "All of your projects.");
  assert.equal(header!.querySelector(".bb-page-intro__actions button")!.textContent, "New");
});

test("page intro validates title", () => {
  assert.throws(() => renderToStaticMarkup(<PageIntro title=" " />), TypeError);
});
