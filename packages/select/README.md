# select (React)

Native `<select>` with placeholder option, disabled options, and ARIA wiring.

## Usage

```tsx
import { Select } from "./packages/select/index.ts";

<Select id="plan" value="pro" placeholder="Choose a plan" options={[{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }]} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id. |
| `name` | `string` | – | Form field name. |
| `options` | `SelectOption[]` (`{ value, label, disabled? }`) | required | Options to render. |
| `value` | `string \| number` | `''` | Initially selected value. |
| `placeholder` | `string` | `''` | Adds an empty-valued first option. |
| `describedBy` | `string` | `''` | Space-separated hint/error ids. |
| `invalid` | `boolean` | `false` | Adds `bb-select--invalid` and `aria-invalid`. |
| `required` | `boolean` | `false` | Marks required and disables the placeholder option. |
| `disabled` | `boolean` | `false` | Disables the select. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Native `<select>` with `aria-describedby`/`aria-invalid`.

## Styling

Copy `bricks-css` (tokens, base, and `components/select.css`) into your app and import them once. This component renders the same `.bb-select` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- invalid HTML `id` throws `TypeError`
- empty or malformed `options` throws `TypeError`
- non-string `placeholder` or `describedBy` throws `TypeError`
