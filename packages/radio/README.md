# radio (React)

Labelled radio input for mutually exclusive option groups.

## Usage

```tsx
import { Radio } from "./packages/radio/index.ts";

<Radio id="plan-pro" name="plan" value="pro" label="Pro" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id shared by input and label. |
| `name` | `string` | required | Group name shared by the radios. |
| `value` | `string` | `'on'` | Submitted value. |
| `label` | `string` | required | Visible label text. |
| `checked` | `boolean` | `false` | Initial checked state (`defaultChecked`). |
| `describedBy` | `string` | `''` | Space-separated hint/error ids. |
| `invalid` | `boolean` | `false` | Adds `bb-radio--invalid` and `aria-invalid`. |
| `required` | `boolean` | `false` | Marks required. |
| `disabled` | `boolean` | `false` | Disables the input. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Native radio semantics; label association via `<label for>`; `aria-describedby`/`aria-invalid` wired.

## Styling

Copy `bricks-css` (tokens, base, and `components/radio.css`) into your app and import them once. This component renders the same `.bb-radio` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- missing or empty `name` or `label` throws `TypeError`
- invalid HTML `id` throws `TypeError`
- non-string `describedBy` throws `TypeError`
