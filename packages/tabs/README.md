# tabs (React)

Tabbed panels with automatic or manual activation, horizontal or vertical orientation, roving tabindex, and Arrow/Home/End keyboard support.

## Usage

```tsx
import { Tabs } from "./packages/tabs/index.ts";

<Tabs
  id="settings"
  defaultSelected="account"
  items={[
    { id: "account", label: "Account", content: <AccountForm /> },
    { id: "billing", label: "Billing", content: <Billing /> },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id; ids are `${id}-tab-${item}` and `${id}-panel-${item}`. |
| `items` | `TabItem[]` (`{ id, label, content: ReactNode, disabled? }`) | required | Tabs to render; ids must be valid and unique. |
| `selected` | `string` | – | Controlled selected tab id. |
| `defaultSelected` | `string` | first enabled item | Uncontrolled initial tab. |
| `onSelectedChange` | `(id: string) => void` | – | Called when the selected tab changes. |
| `activation` | `'automatic' \| 'manual'` | `'automatic'` | Whether arrow keys select immediately or only move focus. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Arrow key axis and `aria-orientation`. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Tablist is `role="tablist"` with `aria-orientation`; triggers are `role="tab"` with `aria-selected`, `aria-controls`, roving `tabindex`, and `disabled` + `aria-disabled` for disabled tabs.
- Panels are `role="tabpanel"` with `aria-labelledby` and `tabindex="0"`; inactive panels carry `hidden`.
- Arrow keys move (and with automatic activation select) the next enabled tab; Home/End jump to the first/last enabled tab; disabled tabs are skipped.

## Styling

Copy `bricks-css` (tokens, base, and `components/tabs.css`) into your app and import them once. This component renders the same `.bb-tabs` classes as the HTML brick; pass `className` to extend the root element.

## Behavior (bricks-js)

Uses `useTabs()` from `bricks-react/hooks`, wrapping `createTabs` from `@brickbay/bricks-js-tabs`. The controller owns selection, activation mode, orientation, looping, disabled skipping, and `handleKey`; the hook exposes `getRootProps()`, `getListProps()`, `getTabProps(id)`, and `getPanelProps(id)` plus `selected` and `select`.

## Failure modes

- empty `items`, duplicate or invalid item ids, or empty labels throw `TypeError`
- unknown `activation` or `orientation` throws `RangeError`
- an unknown or disabled `selected`/`defaultSelected` id throws `RangeError`
