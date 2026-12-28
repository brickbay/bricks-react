# kbd (React)

Keyboard shortcut display grouping one or more `<kbd class="bb-kbd">` keys with `+` separators.

## Usage

```tsx
import { Kbd } from "./packages/kbd/index.ts";

<Kbd keys="Ctrl+K" />
<Kbd keys={["Shift", "Tab"]} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `keys` | `string \| string[]` | required | `"Ctrl+K"` splits on `+`; arrays are used as-is. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- `+` separators are `aria-hidden="true"` so screen readers read the key names only.

## Styling

Copy `bricks-css` (tokens, base, and `components/kbd.css`) into your app and import them once. This component renders the same `.bb-kbd` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- non-string/non-array `keys`, empty array, or empty key throws `TypeError`
