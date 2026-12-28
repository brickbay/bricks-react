# dropdown-menu (React)

Action menu with a trigger button, roving focus, Arrow/Home/End/Enter/Escape keyboard support, disabled and danger items, separators, and outside-click dismissal.

## Usage

```tsx
import { DropdownMenu } from "./packages/dropdown-menu/index.ts";

<DropdownMenu
  id="row-actions"
  trigger="Actions"
  align="end"
  onSelect={(id) => runAction(id)}
  items={[
    { id: "edit", label: "Edit" },
    { id: "delete", label: "Delete", danger: true, separatorBefore: true },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id; derived ids use `${id}-trigger`, `${id}-menu`, `${id}-item-${item}`. |
| `trigger` | `string` | required | Trigger button label. |
| `items` | `DropdownMenuItem[]` (`{ id, label, disabled?, danger?, separatorBefore? }`) | required | Menu entries; ids must be valid and unique. |
| `open` | `boolean` | – | Controlled open state. |
| `defaultOpen` | `boolean` | `false` | Uncontrolled initial open state. |
| `onOpenChange` | `(open: boolean) => void` | – | Called when the menu opens/closes. |
| `onSelect` | `(id: string) => void` | – | Called with the selected item id. |
| `align` | `'start' \| 'end'` | `'start'` | Menu alignment modifier. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Trigger has `aria-haspopup="menu"`, `aria-expanded`, `aria-controls`; the menu is `role="menu"` with `aria-labelledby` and is `hidden` when closed.
- Items are `role="menuitem"` with `tabindex="-1"`; disabled items get `disabled` and `aria-disabled="true"`.
- Focus moves to the active item while open and returns to the trigger on close.

## Styling

Copy `bricks-css` (tokens, base, and `components/dropdown-menu.css`) into your app and import them once. This component renders the same `.bb-dropdown-menu` classes as the HTML brick; pass `className` to extend the root element.

## Behavior (bricks-js)

Uses `useMenu()` from `bricks-react/hooks`, wrapping `createMenu` from `@brickbay/bricks-js-menu`: opening sets the active item, ArrowDown/ArrowUp/Home/End move it (skipping disabled items), Enter/Space select, Escape closes, and Tab closes and lets focus move on. The component adds outside-click dismissal and active-item focus management.

## Failure modes

- invalid `id`, empty `trigger`, empty `items`, duplicate or invalid item ids, or empty labels throw `TypeError`
- unknown `align` throws `RangeError`
