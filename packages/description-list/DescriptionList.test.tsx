import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { DescriptionList } from "./DescriptionList.tsx";

test("description list renders dt/dd pairs", () => {
  const { container } = render(
    <DescriptionList items={[{ term: "Name", description: "Ada" }]} />,
  );
  const dl = container.querySelector("dl.bb-description-list");
  assert.ok(dl);
  assert.equal(container.querySelector("dt.bb-description-list__term")!.textContent, "Name");
  assert.equal(
    container.querySelector("dd.bb-description-list__description")!.textContent,
    "Ada",
  );
});

test("description list validates items", () => {
  assert.throws(() => renderToStaticMarkup(<DescriptionList items={[]} />), TypeError);
  assert.throws(
    () => render(<DescriptionList items={[{ term: "  ", description: "x" }]} />),
    TypeError,
  );
});
