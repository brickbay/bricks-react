# progress (React)

Native `<progress>` bar with a labelled header, optional percent text, and indeterminate mode.

## Usage

```tsx
import { Progress } from "./packages/progress/index.ts";

<Progress label="Uploading" value={42} showValue />
<Progress label="Working" indeterminate />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | – | Current value, clamped to `[0, max]`. |
| `max` | `number` | `100` | Maximum value. |
| `label` | `string` | required | Visible label and `aria-label`. |
| `showValue` | `boolean` | `false` | Adds a `%` readout to the header. |
| `indeterminate` | `boolean` | `false` | Renders the bar without value/max. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- The `<progress>` element carries `aria-label={label}` for assistive tech.

## Styling

Copy `bricks-css` (tokens, base, and `components/progress.css`) into your app and import them once. This component renders the same `.bb-progress` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- missing or empty `label` throws `TypeError`
- non-positive or non-numeric `max` throws `RangeError`
- missing or non-numeric `value` without `indeterminate` throws `TypeError`
