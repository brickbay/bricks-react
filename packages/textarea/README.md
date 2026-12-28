# textarea (React)

Multi-line text entry with `aria-describedby`/`aria-invalid` wiring.

## Usage

```tsx
import { Textarea } from "./packages/textarea/index.ts";

<Textarea id="bio" rows={6} placeholder="Tell us about you" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id. |
| `name` | `string` | – | Form field name. |
| `value` | `string` | `''` | Initial content. |
| `rows` | `number` | `4` | Visible row count. |
| `placeholder` | `string` | – | Placeholder text. |
| `describedBy` | `string` | `''` | Space-separated hint/error ids. |
| `invalid` | `boolean` | `false` | Adds `bb-textarea--invalid` and `aria-invalid`. |
| `required` | `boolean` | `false` | Marks required. |
| `disabled` | `boolean` | `false` | Disables the field. |
| `readonly` | `boolean` | `false` | Makes the field read-only. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Native `<textarea>` semantics with `aria-invalid`/`aria-describedby`.

## Styling

Copy `bricks-css` (tokens, base, and `components/textarea.css`) into your app and import them once. This component renders the same `.bb-textarea` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- invalid HTML `id` throws `TypeError`
- non-positive or non-integer `rows` throws `RangeError`
- non-string `describedBy` throws `TypeError`
