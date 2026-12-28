import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Select } from "./Select.tsx";

test("select renders placeholder and options with selection", () => {
  const { container } = render(
    <Select
      id="plan"
      value="pro"
      placeholder="Choose a plan"
      options={[
        { value: "free", label: "Free" },
        { value: "pro", label: "Pro" },
      ]}
    />,
  );
  const select = container.querySelector("select.bb-select")! as HTMLSelectElement;
  const options = select.querySelectorAll("option");
  assert.equal(options.length, 3);
  assert.equal(options[0]!.textContent, "Choose a plan");
  assert.equal(select.value, "pro");
});

test("select marks invalid and disabled options; validates input", () => {
  const { container } = render(
    <Select id="s" invalid required options={[{ value: 1, label: "One" }, { value: 2, label: "Two", disabled: true }]} />,
  );
  const select = container.querySelector("select.bb-select--invalid")! as HTMLSelectElement;
  assert.equal(select.getAttribute("aria-invalid"), "true");
  assert.equal(select.querySelectorAll("option")[1]!.disabled, true);
  assert.throws(() => renderToStaticMarkup(<Select id="s" options={[]} />), TypeError);
});
