import type { ReactElement } from "react";
import { CodeBlock } from "../code-block.tsx";

const INSTALL = `npm install @brickbay/bricks-react react react-dom`;

const USAGE = `import { useState } from "react";
import { Button, Dialog, Tabs } from "@brickbay/bricks-react";

export function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button label="Delete project" variant="danger" onClick={() => setOpen(true)} />
      <Dialog
        id="confirm"
        title="Delete project?"
        open={open}
        onOpenChange={setOpen}
        footer={<Button label="Delete" variant="danger" />}
      >
        This cannot be undone.
      </Dialog>
      <Tabs
        id="settings"
        items={[
          { id: "account", label: "Account", content: <p>Account settings</p> },
          { id: "billing", label: "Billing", content: <p>Billing settings</p> },
        ]}
      />
    </>
  );
}`;

const IMPORTS = `// Whole package (barrel)
import { Button, Dialog, Tabs } from "@brickbay/bricks-react";

// One brick at a time (best for tree-shaking and copy-in usage)
import { Button } from "@brickbay/bricks-react/button";
import type { ButtonProps, ButtonVariant } from "@brickbay/bricks-react/button";

// Enum constants are exported next to each component
import { BUTTON_VARIANTS, BUTTON_SIZES } from "@brickbay/bricks-react/button";

// Hooks
import { useTabs, useAccordion, useTheme } from "@brickbay/bricks-react/hooks";`;

const CSS = `<link rel="stylesheet" href="bricks-css/tokens/tokens.css" />
<link rel="stylesheet" href="bricks-css/base/base.css" />
<link rel="stylesheet" href="bricks-css/components/button.css" />
<link rel="stylesheet" href="bricks-css/components/dialog.css" />

<html class="bb-base" data-bb-skin="shadcn" data-bb-theme="dark">`;

const COPY_IN = `packages/<brick>/<PascalName>.tsx   component + <PascalName>Props type + enum constants
packages/<brick>/index.ts           named exports for the brick
hooks/use*.ts + hooks/index.ts      React hooks over @brickbay/bricks-js-* controllers
icons/index.tsx                     shared inline SVG Icon helper (not a brick)`;

const HOOKS: ReadonlyArray<[string, string]> = [
  ["useTabs", "@brickbay/bricks-js-tabs"],
  ["useAccordion", "@brickbay/bricks-js-accordion"],
  ["useMenu", "@brickbay/bricks-js-menu"],
  ["useOverlay", "@brickbay/bricks-js-overlay"],
  ["useAnnouncer", "@brickbay/bricks-js-announcer"],
  ["useStore", "@brickbay/bricks-js-store"],
  ["useForm", "@brickbay/bricks-js-form-state"],
  ["useTheme", "@brickbay/bricks-js-theme"],
  ["useFocusTrap", "@brickbay/bricks-js-focus-trap"],
  ["useShortcuts", "@brickbay/bricks-js-shortcuts"],
  ["useWebSocket", "@brickbay/bricks-js-websocket"],
];

export function GettingStartedPage(): ReactElement {
  return (
    <div className="docs-page">
      <header className="docs-page__header">
        <div className="docs-badges">
          <span className="docs-badge docs-badge--accent">Guide</span>
          <span className="docs-badge">36 components</span>
          <span className="docs-badge">11 hooks</span>
        </div>
        <h1 className="docs-title">Getting started</h1>
        <p className="docs-lead">
          bricks-react ships native React components with the same props, <code>.bb-*</code> classes,
          ids, roles, and ARIA attributes as the bricks-html bricks. Behavior is delegated to hooks
          over the dependency-free bricks-js controllers; styling comes from bricks-css.
        </p>
      </header>

      <section className="docs-section docs-prose" aria-labelledby="install-title">
        <h2 className="docs-section__title" id="install-title">
          1. Install
        </h2>
        <p>
          One npm package plus React 18 or 19. The <code>@brickbay/bricks-js-*</code> controllers
          used by the hooks are declared as peer dependencies, so npm 7+ installs them
          automatically.
        </p>
        <CodeBlock code={INSTALL} language="bash" />
      </section>

      <section className="docs-section docs-prose" aria-labelledby="styles-title">
        <h2 className="docs-section__title" id="styles-title">
          2. Load the styles
        </h2>
        <p>
          Components render <code>.bb-&lt;brick&gt;__part--modifier</code> classes, so load
          bricks-css tokens, base, and the component stylesheets you use. Skins and light/dark are
          attributes on the root element — see <a href="#/theming">Theming &amp; skins</a>.
        </p>
        <CodeBlock code={CSS} language="html" />
      </section>

      <section className="docs-section docs-prose" aria-labelledby="usage-title">
        <h2 className="docs-section__title" id="usage-title">
          3. Use a component
        </h2>
        <p>
          Every component is a plain function component that takes typed props and renders semantic
          markup. Interactive components work both controlled and uncontrolled.
        </p>
        <CodeBlock code={USAGE} language="tsx" />
      </section>

      <section className="docs-section docs-prose" aria-labelledby="imports-title">
        <h2 className="docs-section__title" id="imports-title">
          Imports and constants
        </h2>
        <p>
          Import from the package root, from a single brick subpath, or copy the source folder
          directly. Enum constants and <code>*Props</code> types are exported alongside each
          component.
        </p>
        <CodeBlock code={IMPORTS} language="ts" />
      </section>

      <section className="docs-section docs-prose" aria-labelledby="copyin-title">
        <h2 className="docs-section__title" id="copyin-title">
          Copy-in layout
        </h2>
        <p>
          The published package ships the source next to the compiled <code>dist/</code> so
          components can be copied into an app instead of imported:
        </p>
        <CodeBlock code={COPY_IN} language="text" />
      </section>

      <section className="docs-section docs-prose" aria-labelledby="hooks-title">
        <h2 className="docs-section__title" id="hooks-title">
          Hooks
        </h2>
        <p>
          <code>@brickbay/bricks-react/hooks</code> exports 11 hooks. State hooks return props
          getters with the exact ids and ARIA attributes the components use:
        </p>
        <div className="props-table-wrap">
          <table className="props-table">
            <thead>
              <tr>
                <th scope="col">Hook</th>
                <th scope="col">Controller</th>
              </tr>
            </thead>
            <tbody>
              {HOOKS.map(([hook, controller]) => (
                <tr key={hook}>
                  <td>
                    <code>{hook}</code>
                  </td>
                  <td>
                    <code>{controller}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <code>useTabs</code>, <code>useAccordion</code>, <code>useMenu</code>, and{" "}
          <code>useOverlay</code> back the interactive components; <code>useStore</code> and{" "}
          <code>useForm</code> subscribe to bricks-js stores and forms; <code>useTheme</code> applies{" "}
          <code>data-bb-theme</code>; <code>useFocusTrap</code>, <code>useShortcuts</code>, and{" "}
          <code>useWebSocket</code> handle effects. See <code>hooks/README.md</code> in the repo for
          the full option lists.
        </p>
      </section>

      <section className="docs-section docs-prose" aria-labelledby="next-title">
        <h2 className="docs-section__title" id="next-title">
          Next
        </h2>
        <ul>
          <li>
            <a href="#/components/button">Browse all 36 components</a> — each with a live preview,
            playground controls, generated JSX, and a props table.
          </li>
          <li>
            <a href="#/theming">Theming &amp; skins</a> — skins, light/dark, token overrides, and{" "}
            <code>useTheme</code>.
          </li>
          <li>
            <a href="https://brickbay.github.io/bricks-css/">bricks-css docs</a> — tokens, themes,
            component CSS, and icons.
          </li>
          <li>
            <a href="https://brickbay.github.io/bricks-html/">bricks-html docs</a> — the canonical
            markup oracle these components mirror.
          </li>
        </ul>
      </section>
    </div>
  );
}
