# hooks

React glue over the [`bricks-js`](../../bricks-js) behavior bricks. Each hook owns the
React lifecycle (subscriptions, effects, cleanup) and delegates all state and keyboard
logic to a `@brickbay/bricks-js-*` controller, returning props getters with the exact
`.bb-*` ids and ARIA attributes used by the HTML bricks. Hooks are not bricks: they have
no `brick.json` and are copied alongside the components.

React 18/19 compatible (uses `useSyncExternalStore`).

## State hooks

### `useTabs(options)`

Wraps `createTabs` from `@brickbay/bricks-js-tabs`.

```ts
const tabs = useTabs({ id: "settings", items: ["account", "billing"], defaultSelected: "account", activation: "automatic", orientation: "horizontal", loop: true, onChange });
<div {...tabs.getRootProps()}>
  <div {...tabs.getListProps()}>
    <button {...tabs.getTabProps("account")}>Account</button>
  </div>
  <div {...tabs.getPanelProps("account")}>…</div>
</div>;
```

Options: `id`, `items`, `disabled?`, `selected?`, `defaultSelected?`, `activation?`,
`orientation?`, `loop?`, `onChange?`.
Returns: `{ selected, select, getRootProps(), getListProps(), getTabProps(id), getPanelProps(id) }`.
Ids: `{id}-tab-{item}` / `{id}-panel-{item}`. ARIA: `role="tab"`/`"tabpanel"`,
`aria-selected`, `aria-controls`, `aria-labelledby`, `hidden`, roving `tabIndex`,
`disabled`/`aria-disabled`, `aria-orientation`. Keyboard is handled inside
`getTabProps(id).onKeyDown` via the controller's `handleKey` (Arrow keys, Home/End,
Enter/Space in manual mode, disabled skipping) and moves DOM focus to the target tab.

### `useAccordion(options)`

Wraps `createAccordion` from `@brickbay/bricks-js-accordion`.

Options: `id`, `items`, `disabled?`, `open?`, `defaultOpen?`, `multiple?`, `collapsible?`,
`onChange?`.
Returns: `{ open, toggle, setOpen, isOpen, getRootProps(), getItemProps(id), getTriggerProps(id), getPanelProps(id) }`.
Ids: `{id}-trigger-{item}` / `{id}-panel-{item}`. ARIA: `aria-expanded`,
`aria-controls`, `role="region"`, `aria-labelledby`, `hidden`, `data-bb-multiple`,
`data-bb-collapsible`. Keyboard: ArrowDown/ArrowUp/Home/End move focus (skipping
disabled triggers).

### `useMenu(options)`

Wraps `createMenu` from `@brickbay/bricks-js-menu`.

Options: `id`, `items`, `disabled?`, `selected?`, `loop?`, `onSelect?`, `onOpenChange?`,
plus optional `open?`/`defaultOpen?` for controlled/uncontrolled open state.
Returns: `{ open, active, setOpen, close, toggle, getTriggerProps(), getMenuProps(), getItemProps(id) }`.
Ids: `{id}-trigger` / `{id}-menu` / `{id}-item-{item}`. ARIA: `aria-haspopup="menu"`,
`aria-expanded`, `aria-controls`, `role="menu"`, `aria-labelledby`,
`role="menuitem"`, `tabindex="-1"`, `disabled`, `aria-disabled`. Keyboard: ArrowDown
on the trigger opens; ArrowUp/Down/Home/End/Enter/Space/Escape/Tab inside the menu are
delegated to `controller.handleKey`.

### `useOverlay(options)`

Wraps `createOverlay` from `@brickbay/bricks-js-overlay`.

Options: `id?`, `open?`, `defaultOpen?`, `onOpenChange?(open, reason)`.
Returns: `{ open, setOpen, close, toggle, getTriggerProps(), getContentProps(), getBackdropProps() }`.
Ids: `{id}-trigger` / `{id}-content`. ARIA: `aria-haspopup="dialog"`, `aria-expanded`,
`aria-controls`, `role="dialog"`, `aria-labelledby`, `hidden`. Used by `Dialog` and
`Drawer` for open state (synced to native `<dialog>` `showModal()`/`close()`) and by
`Popover` for trigger/content props.

### `useAnnouncer()`

Wraps `createAnnouncer` from `@brickbay/bricks-js-announcer`.

Returns: `{ state, announce(message, { politeness? }), clear(politeness?), regionProps(politeness?) }`.
`state` is `{ polite, assertive }`. `regionProps()` returns
`{ className: "bb-visually-hidden", "aria-live", "aria-atomic": "true" }` for a live
region element:

```tsx
const { state, announce, regionProps } = useAnnouncer();
announce("Saved");
<p {...regionProps("polite")}>{state.polite}</p>;
<p {...regionProps("assertive")}>{state.assertive}</p>;
```

## Data hooks

### `useStore(store)`

Subscribes to a `@brickbay/bricks-js-store` `Store<T>` with `useSyncExternalStore` and
returns the current value; re-renders on every `set`/`update`/`reset`.

### `useForm(form)`

Subscribes to a `@brickbay/bricks-js-form-state` `Form<V>` and returns the latest
`FormSnapshot` (`values`, `errors`, `touched`, `dirty`, `submitting`, `submitted`).

### `useTheme(options)`

Wraps `createTheme` from `@brickbay/bricks-js-theme` and destroys the controller on
unmount.

```ts
const { preference, resolved, set, toggle } = useTheme({ storageKey: "bb-theme" });
```

Options: `storageKey?`, `storage?`, `root?`, `matchMedia?` (same as `createTheme`).
Returns: `{ preference, resolved, set(preference), toggle() }`.

## Effect hooks

### `useFocusTrap(ref, { active?, onEscape?, initialFocus?, returnFocus? })`

Creates a `@brickbay/bricks-js-focus-trap` trap for the element in `ref` and
activates it in an effect while `active` is true; deactivates on cleanup.

### `useShortcuts(shortcuts, options?)`

Registers `{ combo, handler, preventDefault?, stopPropagation?, allowInInput?, scope? }`
entries through `@brickbay/bricks-js-shortcuts` and unregisters them on cleanup.
Options: `target?`, `ignoreEditable?`, `enabled?`. Memoize the `shortcuts` array (its
combos are the effect dependency; handlers always call the latest function).

### `useWebSocket(url, options?)`

Wraps `createWebSocket` from `@brickbay/bricks-js-websocket`, connecting on mount (and
closing on unmount) unless `autoConnect: false`.
Returns: `{ status, connected, send(data), close(code?, reason?), connect() }`.
Callbacks `onOpen`, `onMessage`, `onClose`, `onError`, `onStatus` and the reconnect
options are forwarded to the controller.

## Imports

Hooks import from the published/linked packages `@brickbay/bricks-js-<name>`. In this
repo they are wired as `file:../bricks-js/packages/<name>` in `package.json`; in a
consuming app install the published `@brickbay/bricks-js-*` packages instead.
