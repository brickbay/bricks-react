import type { ReactElement } from "react";
import { Playground } from "../playground.tsx";
import type { Demo } from "../types.ts";
import { familyTitle } from "../types.ts";

export function ComponentPage({ demo }: { demo: Demo }): ReactElement {
  const repo = `https://github.com/brickbay/bricks-react/tree/main/packages/${demo.id}`;
  return (
    <div className="docs-page">
      <header className="docs-page__header">
        <div className="docs-badges">
          <span className="docs-badge docs-badge--accent">{familyTitle(demo.family)}</span>
          <span className="docs-badge">{demo.id}</span>
          <span className="docs-badge">{demo.title}Props</span>
        </div>
        <h1 className="docs-title">{demo.title}</h1>
        <p className="docs-lead">{demo.description}</p>
      </header>

      <Playground key={demo.id} demo={demo} />

      <p className="docs-footer-note">
        Source:{" "}
        <a href={`${repo}/${demo.title}.tsx`}>
          packages/{demo.id}/{demo.title}.tsx
        </a>{" "}
        ·{" "}
        <a href={`${repo}/README.md`}>README</a> · Styled by{" "}
        <a href="https://brickbay.github.io/bricks-css/">bricks-css</a> — see{" "}
        <a href="#/theming">Theming &amp; skins</a>.
      </p>
    </div>
  );
}

export function NotFoundPage({ path }: { path: string }): ReactElement {
  return (
    <div className="docs-page">
      <header className="docs-page__header">
        <div className="docs-badges">
          <span className="docs-badge">404</span>
        </div>
        <h1 className="docs-title">Page not found</h1>
        <p className="docs-lead">
          Nothing is routed at <code>{path || "#/"}</code>. Pick a component from the sidebar, or
          start with{" "}
          <a href="#/components/button">Button</a> or <a href="#/getting-started">Getting started</a>.
        </p>
      </header>
    </div>
  );
}
