# tooltip (React)

Short helper text shown on hover or keyboard focus, wired with `aria-describedby`.

## Usage

```tsx
import { Tooltip } from "./packages/tooltip/index.ts";

<Tooltip id="help-tip" label="More information">
  <button type="button">?</button>
</Tooltip>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id; content id is `${id}-content`. |
| `label` | `string` | required | Tooltip text. |
| `children` | `ReactNode` | required | Trigger content. |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Placement modifier. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- The trigger span is focusable (`tabindex="0"`) and points at the tooltip via `aria-describedby`; the tooltip is `role="tooltip"`.
- Visibility is driven by CSS (`:hover`/`:focus-within`); the content is not `hidden` in the DOM so it can be referenced as a description.

## Styling

Copy `bricks-css` (tokens, base, and `components/tooltip.css`) into your app and import them once. This component renders the same `.bb-tooltip` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- invalid `id` or empty `label` throws `TypeError`
- unknown `side` throws `RangeError`
