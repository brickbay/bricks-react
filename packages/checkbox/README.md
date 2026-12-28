# checkbox (React)

Labelled checkbox input with `aria-describedby`/`aria-invalid` wiring.

## Usage

```tsx
import { Checkbox } from "./packages/checkbox/index.ts";

<Checkbox id="terms" label="Accept terms" describedBy="terms-hint" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id shared by input and label. |
| `name` | `string` | – | Form field name. |
| `value` | `string` | `'on'` | Submitted value. |
| `label` | `string` | required | Visible label text. |
| `checked` | `boolean` | `false` | Initial checked state (`defaultChecked`). |
| `describedBy` | `string` | `''` | Space-separated hint/error ids. |
| `invalid` | `boolean` | `false` | Adds `bb-checkbox--invalid` and `aria-invalid`. |
| `required` | `boolean` | `false` | Marks the input required. |
| `disabled` | `boolean` | `false` | Disables the input. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Input is linked to its `<label for>` and exposes `aria-describedby` and `aria-invalid`.

## Styling

Copy `bricks-css` (tokens, base, and `components/checkbox.css`) into your app and import them once. This component renders the same `.bb-checkbox` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- invalid HTML `id` throws `TypeError`
- missing or empty `label` throws `TypeError`
- non-string `describedBy` throws `TypeError`
