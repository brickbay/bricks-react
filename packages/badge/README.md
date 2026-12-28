# badge (React)

Compact status or category label with semantic tones. Native React component with the same `.bb-badge` markup as the HTML brick.

## Usage

```tsx
import { Badge } from "./packages/badge/index.ts";

<Badge label="Beta" tone="info" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Visible badge text (rendered as React text). |
| `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'neutral'` | Semantic tone modifier. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Renders plain text in a `<span>`; tone is visual only, so include state in the label or nearby text.

## Styling

Copy `bricks-css` (tokens, base, and `components/badge.css`) into your app and import them once. This component renders the same `.bb-badge` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- missing or empty `label` throws `TypeError`
- unknown `tone` throws `RangeError`
