# icon-button (React)

Square icon-only `<button>` with an inline SVG icon, accessible label, optional toggle (`pressed`) and loading state.

## Usage

```tsx
import { IconButton } from "./packages/icon-button/index.ts";

<IconButton icon="search" label="Search" variant="ghost" />
<IconButton icon="check" label="Favorite" pressed />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `string` | required | Icon name from the bricks icon set. |
| `label` | `string` | required | Accessible name (`aria-label`). |
| `variant` | `'default' \| 'primary' \| 'danger' \| 'ghost'` | `'default'` | Style modifier. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size modifier (icon 14/16/20px). |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type. |
| `disabled` | `boolean` | `false` | Disables the button. |
| `loading` | `boolean` | `false` | Sets `aria-busy`, disables, renders a spinner. |
| `pressed` | `boolean` | – | Adds `aria-pressed` for toggle buttons. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Icon-only buttons always carry `aria-label`; the SVG is `aria-hidden="true"`.

## Styling

Copy `bricks-css` (tokens, base, and `components/icon-button.css`) into your app and import them once. This component renders the same `.bb-icon-button` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- empty `label` or `icon` throws `TypeError`
- unknown `variant`, `size`, `type`, or icon name throws `RangeError`
- non-boolean `pressed` throws `TypeError`
