# button (React)

Native `<button>` with variants, sizes, disabled and loading states, plus exported enum constants.

## Usage

```tsx
import { Button, BUTTON_VARIANTS } from "./packages/button/index.ts";

<Button label="Save" variant="primary" />
<Button label="Delete" variant="danger" size="sm" />
<Button label="Saving" loading />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Visible button text. |
| `variant` | `'default' \| 'primary' \| 'danger' \| 'ghost'` | `'default'` | Style modifier. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size modifier. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type. |
| `disabled` | `boolean` | `false` | Disables the button. |
| `loading` | `boolean` | `false` | Sets `aria-busy`, disables, renders a spinner. |
| `ariaLabel` | `string` | – | Optional accessible label. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Uses the native `<button>` element with `type`, `disabled`, `aria-busy` and optional `aria-label`.
- The loading spinner is `aria-hidden="true"`.

## Styling

Copy `bricks-css` (tokens, base, and `components/button.css`) into your app and import them once. This component renders the same `.bb-button` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- missing or empty `label` throws `TypeError`
- unknown `variant`, `size`, or `type` throws `RangeError`
