# bricks-react

<img src="assets/logo.svg" width="72" height="72" alt="Brickbay">

[![CI](https://github.com/brickbay/bricks-react/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/brickbay/bricks-react/actions/workflows/ci.yml)
![bricks count](assets/badge-bricks.svg)
![typescript](assets/badge-typescript.svg)
![distribution](assets/badge-esm.svg)
![node version](assets/badge-node.svg)

Native React copy-in components with the same names, `.bb-*` classes, ids, roles,
ARIA attributes, and option names as the `bricks-html` bricks, with behavior delegated
to hooks over the dependency-free [`bricks-js`](../bricks-js) bricks. Styles come from
[`bricks-css`](../bricks-css).

- **36 components** in `packages/<brick>/`: `<PascalName>.tsx` (named component + exported
  `Props` type + enum constants), `index.ts`, `<PascalName>.test.tsx`, `brick.json`,
  `README.md`.
- **11 hooks** in `hooks/`: `useTabs`, `useAccordion`, `useMenu`, `useOverlay`,
  `useAnnouncer`, `useStore`, `useForm`, `useTheme`, `useFocusTrap`, `useShortcuts`,
  `useWebSocket` (see [`hooks/README.md`](./hooks/README.md)).
- **Shared icon helper** in `icons/index.tsx` (inline SVG components for the bricks icon
  set; internal glue, not a brick).
- **Tests** in each package plus `hooks/hooks.test.ts`; `tests/dom.ts` sets up jsdom
  globals for `@testing-library/react`.

## Components

| Brick | Component | Props type | Behavior |
| --- | --- | --- | --- |
| `accordion` | `Accordion` | `AccordionProps` | `useAccordion` → `@brickbay/bricks-js-accordion` |
| `avatar` | `Avatar` | `AvatarProps` | — |
| `badge` | `Badge` | `BadgeProps` | — |
| `breadcrumb` | `Breadcrumb` | `BreadcrumbProps` | — |
| `button` | `Button` | `ButtonProps` | — |
| `checkbox` | `Checkbox` | `CheckboxProps` | — |
| `description-list` | `DescriptionList` | `DescriptionListProps` | — |
| `dialog` | `Dialog` | `DialogProps` | `useOverlay` + native `<dialog>` |
| `divider` | `Divider` | `DividerProps` | — |
| `drawer` | `Drawer` | `DrawerProps` | `useOverlay` + native `<dialog>` |
| `dropdown-menu` | `DropdownMenu` | `DropdownMenuProps` | `useMenu` → `@brickbay/bricks-js-menu` |
| `empty-state` | `EmptyState` | `EmptyStateProps` | — |
| `field` | `Field` | `FieldProps` | — |
| `icon-button` | `IconButton` | `IconButtonProps` | — |
| `input` | `Input` | `InputProps` | — |
| `kbd` | `Kbd` | `KbdProps` | — |
| `list` | `List` | `ListProps` | — |
| `notice` | `Notice` | `NoticeProps` | — |
| `page-intro` | `PageIntro` | `PageIntroProps` | — |
| `pagination` | `Pagination` | `PaginationProps` | — |
| `panel` | `Panel` | `PanelProps` | — |
| `popover` | `Popover` | `PopoverProps` | `useOverlay` → `@brickbay/bricks-js-overlay` |
| `progress` | `Progress` | `ProgressProps` | — |
| `radio` | `Radio` | `RadioProps` | — |
| `section-heading` | `SectionHeading` | `SectionHeadingProps` | — |
| `select` | `Select` | `SelectProps` | — |
| `skeleton` | `Skeleton` | `SkeletonProps` | — |
| `skip-link` | `SkipLink` | `SkipLinkProps` | — |
| `spinner` | `Spinner` | `SpinnerProps` | — |
| `switch` | `Switch` | `SwitchProps` | — |
| `table` | `Table` | `TableProps` | — |
| `tabs` | `Tabs` | `TabsProps` | `useTabs` → `@brickbay/bricks-js-tabs` |
| `text-link` | `TextLink` | `TextLinkProps` | — |
| `textarea` | `Textarea` | `TextareaProps` | — |
| `toast` | `Toast` | `ToastProps` | `onDismiss` callback |
| `tooltip` | `Tooltip` | `TooltipProps` | CSS hover/focus + `aria-describedby` |

## Usage

```tsx
import { useState } from "react";
import { Button } from "./packages/button/index.ts";
import { Dialog } from "./packages/dialog/index.ts";
import { Tabs } from "./packages/tabs/index.ts";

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
}
```

Props mirror the HTML brick options 1:1 (same names, literal unions, defaults), except
`children`, `footer`, `actions`, and `content` accept `ReactNode` instead of trusted HTML
strings. Enum constants and types are exported alongside each component (for example
`BUTTON_VARIANTS`, `BUTTON_SIZES`, `ButtonVariant`, `ButtonProps`). Interactive components
support controlled and uncontrolled usage (`open`/`defaultOpen`/`onOpenChange`,
`selected`/`defaultSelected`/`onSelectedChange`, `open`/`defaultOpen`/`onOpenChange` for
accordion, plus `onSelect` for menus and `onDismiss` for toasts).

## Install

Published on npm as a single package (`@brickbay/bricks-react`), or copy the component folders into your app:

```bash
npm install @brickbay/bricks-react react react-dom
```

```tsx
import { Button, Dialog, Tabs } from "@brickbay/bricks-react";
import { useTabs, useTheme } from "@brickbay/bricks-react/hooks";
import { Accordion } from "@brickbay/bricks-react/accordion";
```

The package declares the `@brickbay/bricks-js-*` packages it uses as peer dependencies
(npm 7+ installs peers automatically) and ships compiled `dist/` plus the copy-in
sources under `packages/<brick>/`, `hooks/`, and `icons/`:

```text
packages/<brick>/<PascalName>.tsx
packages/<brick>/index.ts
icons/index.tsx            # shared Icon helper used by dialog/drawer/notice/toast/empty-state/icon-button
hooks/use*.ts (+ hooks/index.ts)   # shared hooks used by interactive components
```

For local development in this repo the `@brickbay/bricks-js-*` packages are linked as
`file:` devDependencies:

```json
"@brickbay/bricks-js-tabs": "file:../bricks-js/packages/tabs"
```

Those linked packages export compiled files from `dist/`, so run `npm install && npm run build`
in the `../bricks-js` checkout before typechecking or building this repo (the CI, Release,
and Pages workflows do this automatically).

The hooks import the packages by bare specifier, so copying a component into an app
only requires installing the matching `@brickbay/bricks-js-*` packages from npm.

## Styling and theming

Load `bricks-css` once (tokens, base, and the per-component CSS):

```html
<link rel="stylesheet" href="bricks-css/tokens/tokens.css" />
<link rel="stylesheet" href="bricks-css/base/base.css" />
<link rel="stylesheet" href="bricks-css/components/button.css" />
```

Every React component renders the same `.bb-<brick>__part--modifier` classes as the
HTML brick, so `bricks-css/components/<brick>.css` styles it directly. Themes are
selected with `data-bb-skin` on the root element (`themes/shadcn.css`,
`themes/material.css`, `themes/bootstrap.css`, `themes/bricks.css`) and light/dark with
`data-bb-theme` — `useTheme()` applies `data-bb-theme` from `@brickbay/bricks-js-theme`.
Only `var(--bb-*)` tokens are referenced by component CSS, so overriding tokens or
picking a skin restyles all of the components at once.

## Scripts

```bash
npm install       # link @brickbay/bricks-js-* from ../bricks-js/packages (local dev)
npm run typecheck # tsc --noEmit (root + site/tsconfig.json for site/src)
npm run build     # compile dist/ (ESM + d.ts) via tsconfig.build.json
npm run build:test# compile TSX tests to .test-build (tsc -p tsconfig.test.json)
npm test          # build:test + node --test .test-build (includes the site build test)
npm run check     # typecheck + test + build
npm run build:site# bundle the GitHub Pages docs site into _site/
```

`tsconfig.json` typechecks with `strict`, `noUncheckedIndexedAccess`, `jsx: react-jsx`,
`module: NodeNext`, `allowImportingTsExtensions`, `verbatimModuleSyntax`,
`erasableSyntaxOnly`, and `noEmit`. `tsconfig.test.json` emits to `.test-build` with
`rewriteRelativeImportExtensions` so Node can run the compiled test files. Every test
file imports `../tests/dom.ts` first, which sets up jsdom globals (including a minimal
`<dialog>` `showModal()`/`close()` polyfill) and `IS_REACT_ACT_ENVIRONMENT`.

## Site

The docs site lives at <https://brickbay.github.io/bricks-react/> and is built from
`site/` into `_site/` (gitignored):

```bash
npm run build:site          # node scripts/build-site.mjs -> _site/
node scripts/build-site.mjs --out /tmp/bricks-react-site   # custom output dir
make site-build             # same as npm run build:site
make site-serve             # build, then python3 -m http.server 8080 --directory _site
```

The build needs two sibling checkouts next to this repo (same layout as the CI and
Pages workflows): `../bricks-js` for the `file:` dev dependencies used by the hooks, and
`../bricks-css` for the tokens, base reset, four themes, 36 component stylesheets, and
icons that the docs pages load from `../bricks-css/...` (copied to `_site/bricks-css/`).
The build script fails with a clear message when `../bricks-css` is missing.

`scripts/build-site.mjs` bundles `site/src/main.tsx` with esbuild (React/ReactDOM from
`node_modules`, the real components from `packages/<brick>/index.ts`, and hooks from
`hooks/index.ts`) into `_site/assets/app.js`, copies `site/static/` (landing page, docs
shell, `site.css`) and `assets/logo.svg`.

- `site/static/index.html` — landing page (install snippet, feature chips, links to the
  bricks-css/bricks-html sites and GitHub).
- `site/static/docs/index.html` — shadcn-style docs shell: top bar (skin switcher
  `data-bb-skin`, light/dark toggle `data-bb-theme` persisted in `localStorage`, sibling
  site and GitHub links), searchable sidebar, and the React mount points.
- `site/src/` — the docs app: hash router (`#/components/<brick>`, `#/getting-started`,
  `#/theming`; default `button`), sidebar, playground (live preview + controls + generated
  JSX + copyable code block + props table), and per-family demo metadata for all 36
  components in `site/src/demos/`.

`.github/workflows/pages.yml` builds and deploys `_site/` on pushes to `main` (checking
out `bricks-js` and `bricks-css` as siblings), and `tests/site.test.ts` verifies the build
output, demo metadata coverage, and that `site/static/` has no external asset URLs.

## Publishing

Releases use [Changesets](https://github.com/changesets/changesets). The root package
is the single published npm package `@brickbay/bricks-react` (public access).

1. Run `npx changeset` and pick the semver bump; commit the generated `.changeset/*.md` file.
2. On push to `main`, `.github/workflows/release.yml` checks out `bricks-js` as a sibling
   directory, runs `npm run check`, and lets `changesets/action` open or update a release PR.
3. Merging the release PR runs `npm run release` (`build` then `changeset publish`),
   publishing `@brickbay/bricks-react` to GitHub Packages.

While npmjs.com publishing is pending, packages publish to GitHub Packages
(`publishConfig.registry: https://npm.pkg.github.com`), authenticated with the workflow's
`GITHUB_TOKEN` (`packages: write`). Consumers install with an `.npmrc`:

```text
@brickbay:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

To switch to npmjs.com later, remove `registry` from `publishConfig`, point
`release.yml` back at `https://registry.npmjs.org`, restore provenance, and configure
trusted publishing. `exports` maps `.` to the barrel `index.ts`,
`./hooks` to `hooks/index.ts`, and `./<brick>` to `packages/<brick>/index.ts`; `files`
ships `dist`, `packages`, `hooks`, `icons`, `assets`, and `README.md`.

## Layout

```text
index.ts            barrel export for the package root
packages/<brick>/   one copy-in brick per component
hooks/              React hooks over bricks-js controllers
icons/              shared inline SVG icon helper (not a brick)
scripts/            build-site.mjs (GitHub Pages docs build -> _site/)
site/               docs site source (src/ app, static/ HTML + CSS) -> _site/
tests/dom.ts        jsdom test environment
tests/site.test.ts  docs site build + metadata tests
.changeset/         Changesets config and pending release notes
registry/index.json catalog (catalog_version 1, 36 entries)
assets/             logos and badges
```

See each `packages/<brick>/README.md` for the props table, accessibility notes, styling,
behavior wiring, and failure modes.
