import "../../tests/dom.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { SectionHeading } from "./SectionHeading.tsx";

test("section heading renders configured heading level with eyebrow and description", () => {
  const { container } = render(
    <SectionHeading
      title="Members"
      level={3}
      id="members-heading"
      eyebrow="Team"
      description="People in this workspace."
      actions={<a href="/invite">Invite</a>}
    />,
  );
  const heading = container.querySelector("h3.bb-section-heading__title")!;
  assert.equal(heading.getAttribute("id"), "members-heading");
  assert.equal(heading.textContent, "Members");
  assert.equal(container.querySelector(".bb-section-heading__eyebrow")!.textContent, "Team");
  assert.equal(
    container.querySelector(".bb-section-heading__description")!.textContent,
    "People in this workspace.",
  );
  assert.ok(container.querySelector(".bb-section-heading__actions a"));
});

test("section heading defaults to h2 and validates level/id", () => {
  const { container } = render(<SectionHeading title="Plain" />);
  assert.ok(container.querySelector("h2.bb-section-heading__title"));
  assert.throws(() => renderToStaticMarkup(<SectionHeading title="x" level={5 as never} />), RangeError);
  assert.throws(() => renderToStaticMarkup(<SectionHeading title="x" id="bad id" />), TypeError);
});
