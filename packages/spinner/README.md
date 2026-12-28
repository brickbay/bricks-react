# spinner (React)

Indeterminate loading spinner, decorative by default, with an optional screen-reader status label.

## Usage

```tsx
import { Spinner } from "./packages/spinner/index.ts";

<Spinner label="Loading invoices" size="lg" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | – | Screen-reader status text. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size modifier. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Without a label it is `aria-hidden`; with one it becomes `role="status"` plus `.bb-visually-hidden` text.

## Styling

Copy `bricks-css` (tokens, base, and `components/spinner.css`) into your app and import them once. This component renders the same `.bb-spinner` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- unknown `size` throws `RangeError`
- empty or non-string `label` throws `TypeError`
