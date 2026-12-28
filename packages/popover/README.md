# popover (React)

Anchored interactive content toggled from a trigger button, with Escape and outside-click dismissal.

## Usage

```tsx
import { Popover } from "./packages/popover/index.ts";

<Popover id="filters" trigger="Filters" side="bottom" align="end">
  <p>Filter controls</p>
</Popover>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id; trigger/content ids are `${id}-trigger` and `${id}-content`. |
| `trigger` | `string` | required | Trigger button label. |
| `children` | `ReactNode` | required | Popover content. |
| `open` | `boolean` | – | Controlled open state. |
| `defaultOpen` | `boolean` | `false` | Uncontrolled initial open state. |
| `onOpenChange` | `(open: boolean) => void` | – | Called when open state changes. |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'` | Placement modifier. |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Alignment modifier. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Trigger has `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls`; content is `role="dialog"` with `aria-labelledby` and `hidden` when closed.

## Styling

Copy `bricks-css` (tokens, base, and `components/popover.css`) into your app and import them once. This component renders the same `.bb-popover` classes as the HTML brick; pass `className` to extend the root element.

## Behavior (bricks-js)

Uses `useOverlay()` from `bricks-react/hooks` over `createOverlay` from `@brickbay/bricks-js-overlay`. The trigger toggles the overlay, Escape closes it (handled on the root keydown), and a document `mousedown` listener closes it on outside clicks.

## Failure modes

- invalid `id` or empty `trigger` throws `TypeError`
- unknown `side` or `align` throws `RangeError`
