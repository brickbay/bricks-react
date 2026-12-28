# switch (React)

On/off switch built on a checkbox input with `role="switch"`, styled track and thumb.

## Usage

```tsx
import { Switch } from "./packages/switch/index.ts";

<Switch id="dark-mode" label="Dark mode" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id shared by input and label. |
| `name` | `string` | – | Form field name. |
| `value` | `string` | `'on'` | Submitted value. |
| `label` | `string` | required | Visible label text. |
| `checked` | `boolean` | `false` | Initial state (`defaultChecked`). |
| `describedBy` | `string` | `''` | Space-separated hint/error ids. |
| `invalid` | `boolean` | `false` | Adds `bb-switch--invalid` and `aria-invalid`. |
| `required` | `boolean` | `false` | Marks required. |
| `disabled` | `boolean` | `false` | Disables the input. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- The input keeps `role="switch"` and native checkbox keyboard behavior; the track is `aria-hidden`.

## Styling

Copy `bricks-css` (tokens, base, and `components/switch.css`) into your app and import them once. This component renders the same `.bb-switch` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- missing or empty `label` throws `TypeError`
- invalid HTML `id` throws `TypeError`
- non-string `describedBy` throws `TypeError`
