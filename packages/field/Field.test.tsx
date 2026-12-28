import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Field } from "./Field.tsx";
import { Input } from "../input/Input.tsx";

test("field wires label, hint and error ids into the control", () => {
  let seen = { id: "", describedBy: "", invalid: false, required: false };
  const { container } = render(
    <Field
      id="email"
      label="Email"
      hint="We never share it."
      error="Email is required"
      required
      control={(aria) => {
        seen = aria;
        return <Input id={aria.id} describedBy={aria.describedBy} invalid={aria.invalid} required={aria.required} />;
      }}
    />,
  );
  const root = container.querySelector(".bb-field--invalid")!;
  assert.ok(root);
  assert.equal(container.querySelector("label.bb-field__label")!.getAttribute("for"), "email");
  assert.equal(container.querySelector(".bb-field__required")!.getAttribute("aria-hidden"), "true");
  assert.equal(container.querySelector(".bb-field__hint")!.getAttribute("id"), "email-hint");
  const error = container.querySelector(".bb-field__error")!;
  assert.equal(error.getAttribute("id"), "email-error");
  assert.equal(error.getAttribute("role"), "alert");
  assert.deepEqual(seen, { id: "email", describedBy: "email-hint email-error", invalid: true, required: true });
  assert.equal(container.querySelector("input")!.getAttribute("aria-describedby"), "email-hint email-error");
});

test("field without hint/error exposes empty describedBy", () => {
  let describedBy = "x";
  render(
    <Field
      id="name"
      label="Name"
      control={(aria) => {
        describedBy = aria.describedBy;
        return <input id={aria.id} />;
      }}
    />,
  );
  assert.equal(describedBy, "");
});

test("field validates options", () => {
  assert.throws(() => renderToStaticMarkup(<Field id="bad id" label="L" control={() => null} />), TypeError);
  assert.throws(() => renderToStaticMarkup(<Field id="ok" label=" " control={() => null} />), TypeError);
  assert.throws(
    () => render(<Field id="ok" label="L" control={"x" as never} />),
    TypeError,
  );
});
