# input (React)

Text input with `aria-describedby`/`aria-invalid` wiring and native attributes.

## Usage

```tsx
import { Input } from "./packages/input/index.ts";

<Input id="email" name="email" type="email" placeholder="you@example.com" autocomplete="email" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id. |
| `name` | `string` | – | Form field name. |
| `type` | `string` | `'text'` | Native input type. |
| `value` | `string` | `''` | Initial value (`defaultValue`). |
| `placeholder` | `string` | – | Placeholder text. |
| `describedBy` | `string` | `''` | Space-separated hint/error ids. |
| `invalid` | `boolean` | `false` | Adds `bb-input--invalid` and `aria-invalid`. |
| `required` | `boolean` | `false` | Marks required. |
| `disabled` | `boolean` | `false` | Disables the input. |
| `readonly` | `boolean` | `false` | Makes the input read-only. |
| `autocomplete` | `string` | – | Maps to the native `autocomplete` attribute. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Native `<input>` with `aria-invalid`/`aria-describedby`; pair with `Field` for a label.

## Styling

Copy `bricks-css` (tokens, base, and `components/input.css`) into your app and import them once. This component renders the same `.bb-input` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- invalid HTML `id` throws `TypeError`
- non-string `describedBy` throws `TypeError`
