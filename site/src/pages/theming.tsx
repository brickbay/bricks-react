import { useSyncExternalStore } from "react";
import type { ReactElement } from "react";
import { Badge, BADGE_TONES } from "../../../packages/badge/index.ts";
import { Button } from "../../../packages/button/index.ts";
import { Input } from "../../../packages/input/index.ts";
import { Notice } from "../../../packages/notice/index.ts";
import { Progress } from "../../../packages/progress/index.ts";
import { Switch } from "../../../packages/switch/index.ts";
import { CodeBlock } from "../code-block.tsx";
import {
  getSkin,
  getTheme,
  requestTheme,
  setSkin,
  SKINS,
  subscribeTheme,
  type Skin,
  type ThemeMode,
} from "../theme.ts";

const CSS_SNIPPET = `<!-- 1. tokens: default bricks theme values + color-scheme + light-dark() -->
<link rel="stylesheet" href="bricks-css/tokens/tokens.css" />
<!-- 2. opt-in reset, focus ring, visually-hidden, reduced motion -->
<link rel="stylesheet" href="bricks-css/base/base.css" />
<!-- 3. skins (pick one, or load all four and switch the attribute) -->
<link rel="stylesheet" href="bricks-css/themes/bricks.css" />
<link rel="stylesheet" href="bricks-css/themes/shadcn.css" />
<link rel="stylesheet" href="bricks-css/themes/material.css" />
<link rel="stylesheet" href="bricks-css/themes/bootstrap.css" />
<!-- 4. only the component stylesheets you use (all 36 live in bricks-css/components/) -->
<link rel="stylesheet" href="bricks-css/components/button.css" />
<link rel="stylesheet" href="bricks-css/components/dialog.css" />
<link rel="stylesheet" href="bricks-css/components/tabs.css" />

<html class="bb-base" data-bb-skin="shadcn" data-bb-theme="dark">`;

const SKIN_SNIPPET = `// Skin is pure CSS: it selects the :root[data-bb-skin="<name>"] token block.
document.documentElement.setAttribute("data-bb-skin", "shadcn"); // bricks | shadcn | material | bootstrap

// Light/dark is the data-bb-theme attribute. Remove it to follow the OS
// (tokens.css declares color-scheme: light dark and uses light-dark()).
document.documentElement.setAttribute("data-bb-theme", "dark"); // light | dark
document.documentElement.removeAttribute("data-bb-theme");`;

const THEME_HOOK_SNIPPET = `import { useTheme } from "@brickbay/bricks-react/hooks";

export function ThemeToggle() {
  const { preference, resolved, set, toggle } = useTheme({ storageKey: "bb-theme" });

  return (
    <button type="button" onClick={toggle} aria-label="Toggle color theme">
      {resolved === "dark" ? "Dark" : "Light"} mode (preference: {preference})
    </button>
  );
}`;

const TOKEN_SNIPPET = `/* Override any token on :root (or inside your own skin block) and every
   component that uses it restyles — component CSS only references var(--bb-*). */
:root {
  --bb-color-primary: #4f46e5;
  --bb-color-primary-hover: #4338ca;
  --bb-radius-md: 0.75rem;
}`;

export function ThemingPage(): ReactElement {
  const skin = useSyncExternalStore(subscribeTheme, getSkin, (): Skin => "bricks");
  const theme = useSyncExternalStore(subscribeTheme, getTheme, (): ThemeMode => "light");

  return (
    <div className="docs-page">
      <header className="docs-page__header">
        <div className="docs-badges">
          <span className="docs-badge docs-badge--accent">Guide</span>
          <span className="docs-badge">bricks-css</span>
        </div>
        <h1 className="docs-title">Theming &amp; skins</h1>
        <p className="docs-lead">
          bricks-react renders the same <code>.bb-*</code> classes as bricks-html, so styling comes
          entirely from bricks-css: four skins selected with <code>data-bb-skin</code> and light/dark
          selected with <code>data-bb-theme</code>. Switching either attribute restyles every
          component — and this docs shell — instantly.
        </p>
      </header>

      <section className="docs-section" aria-labelledby="skins-title">
        <h2 className="docs-section__title" id="skins-title">
          Live skin &amp; theme switcher
        </h2>
        <p className="docs-section__hint">
          Sets <code>data-bb-skin</code> / <code>data-bb-theme</code> on this document&apos;s{" "}
          <code>&lt;html&gt;</code> and persists them in <code>localStorage</code> (same controls as
          the top bar). Light/dark goes through the real <code>useTheme</code> hook from{" "}
          <code>@brickbay/bricks-react/hooks</code>, so this page dogfoods the same controller your
          app uses.
        </p>

        <div className="playground">
          <div className="playground__body">
            <div className="pg-field pg-field--wide">
              <span className="pg-field__label">
                data-bb-skin <small>current: {skin}</small>
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }} role="group" aria-label="Skin">
                {SKINS.map((name) => (
                  <button
                    key={name}
                    type="button"
                    className="playground__reset"
                    aria-pressed={skin === name}
                    onClick={() => setSkin(name)}
                    style={
                      skin === name
                        ? { borderColor: "var(--bb-color-primary)", color: "var(--bb-color-primary)", fontWeight: 700 }
                        : undefined
                    }
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
            <div className="pg-field pg-field--wide">
              <span className="pg-field__label">
                data-bb-theme <small>current: {theme}</small>
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }} role="group" aria-label="Theme">
                {(["light", "dark"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className="playground__reset"
                    aria-pressed={theme === mode}
                    onClick={() => requestTheme(mode)}
                    style={
                      theme === mode
                        ? { borderColor: "var(--bb-color-primary)", color: "var(--bb-color-primary)", fontWeight: 700 }
                        : undefined
                    }
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="preview" style={{ marginTop: "1rem" }}>
          <span className="preview__label">
            {skin} · {theme}
          </span>
          <div className="preview-stage bb-base">
            <Button label="Primary" variant="primary" />
            <Button label="Default" />
            <Button label="Danger" variant="danger" />
            <Button label="Ghost" variant="ghost" />
            {BADGE_TONES.map((tone) => (
              <Badge key={tone} label={tone} tone={tone} />
            ))}
            <span style={{ width: "100%", maxWidth: "18rem" }}>
              <Input id="theming-input" placeholder="Themed input" />
            </span>
            <Switch id="theming-switch" label="Themed switch" checked />
            <span style={{ width: "100%", maxWidth: "24rem" }}>
              <Notice tone="info" title="Every component follows the tokens">
                Skins and light/dark only swap bricks-css token values.
              </Notice>
            </span>
            <span style={{ width: "100%", maxWidth: "24rem" }}>
              <Progress label="Token coverage" value={86} showValue />
            </span>
          </div>
        </div>
      </section>

      <section className="docs-section docs-prose" aria-labelledby="load-title">
        <h2 className="docs-section__title" id="load-title">
          Loading bricks-css
        </h2>
        <p>
          Include tokens and base once, then the skins and the component stylesheets you use. This
          docs site loads them from <code>../bricks-css/...</code> (the build copies the sibling
          bricks-css <code>tokens/</code>, <code>base/</code>, <code>themes/</code>,{" "}
          <code>components/</code>, and <code>icons/</code> folders into <code>_site/bricks-css/</code>).
        </p>
        <CodeBlock code={CSS_SNIPPET} language="html" />
      </section>

      <section className="docs-section docs-prose" aria-labelledby="attributes-title">
        <h2 className="docs-section__title" id="attributes-title">
          Skins and light/dark attributes
        </h2>
        <p>
          <code>data-bb-skin</code> picks a skin block (<code>:root[data-bb-skin=&quot;bricks&quot;]</code>,{" "}
          <code>shadcn</code>, <code>material</code>, <code>bootstrap</code>). <code>data-bb-theme</code>{" "}
          forces <code>light</code> or <code>dark</code>; omit it to follow the operating system via{" "}
          <code>color-scheme: light dark</code> and <code>light-dark()</code>.
        </p>
        <CodeBlock code={SKIN_SNIPPET} language="ts" />
      </section>

      <section className="docs-section docs-prose" aria-labelledby="hook-title">
        <h2 className="docs-section__title" id="hook-title">
          The <code>useTheme</code> hook
        </h2>
        <p>
          <code>useTheme</code> from <code>@brickbay/bricks-react/hooks</code> wraps the bricks-js
          theme controller: it applies <code>data-bb-theme</code> on the root element, resolves{" "}
          <code>system</code> against <code>matchMedia</code>, persists the preference, and cleans up
          on unmount. Options: <code>storageKey?</code>, <code>storage?</code>, <code>root?</code>,{" "}
          <code>matchMedia?</code>. Returns <code>{"{ preference, resolved, set, toggle }"}</code>.
        </p>
        <CodeBlock code={THEME_HOOK_SNIPPET} language="tsx" />
        <p>
          <code>useTheme</code> manages light/dark only — skins are a CSS concern, so set{" "}
          <code>data-bb-skin</code> yourself (or from your own preference store).
        </p>
      </section>

      <section className="docs-section docs-prose" aria-labelledby="tokens-title">
        <h2 className="docs-section__title" id="tokens-title">
          Overriding tokens
        </h2>
        <p>
          Every component stylesheet only references <code>var(--bb-*)</code>, so overriding a token
          restyles all components at once:
        </p>
        <CodeBlock code={TOKEN_SNIPPET} language="css" />
        <p>
          Browse the full token and skin catalog on the{" "}
          <a href="https://brickbay.github.io/bricks-css/">bricks-css docs site</a>.
        </p>
      </section>
    </div>
  );
}
