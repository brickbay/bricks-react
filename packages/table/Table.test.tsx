import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Table } from "./Table.tsx";

test("table renders region, caption, head and rows", () => {
  const { container } = render(
    <Table
      caption="Invoices"
      columns={[
        { key: "id", label: "ID" },
        { key: "amount", label: "Amount", numeric: true, render: (value) => `$${String(value)}` },
      ]}
      rows={[{ id: "INV-1", amount: 42 }]}
    />,
  );
  const region = container.querySelector(".bb-table-wrap")!;
  assert.equal(region.getAttribute("role"), "region");
  assert.equal(region.getAttribute("tabindex"), "0");
  assert.equal(region.getAttribute("aria-label"), "Invoices");
  assert.equal(container.querySelector("caption.bb-table__caption")!.textContent, "Invoices");
  assert.equal(container.querySelectorAll("th.bb-table__cell").length, 2);
  assert.ok(container.querySelector("th.bb-table__cell--numeric"));
  const cells = container.querySelectorAll("td.bb-table__cell");
  assert.equal(cells[0]!.textContent, "INV-1");
  assert.equal(cells[1]!.textContent, "$42");
});

test("empty table renders empty row spanning all columns", () => {
  const { container } = render(
    <Table columns={[{ key: "a", label: "A" }, { key: "b", label: "B" }]} rows={[]} empty="No invoices" />,
  );
  const empty = container.querySelector("td.bb-table__empty")!;
  assert.equal(empty.textContent, "No invoices");
  assert.equal(empty.getAttribute("colspan"), "2");
  assert.equal(container.querySelector(".bb-table-wrap")!.getAttribute("aria-label"), "Table");
});

test("table validates columns and rows", () => {
  assert.throws(() => renderToStaticMarkup(<Table columns={[]} rows={[]} />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Table columns={[{ key: "a", label: "A" }]} rows={"x" as never} />), TypeError);
});
