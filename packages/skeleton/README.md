# skeleton (React)

Loading placeholders for text, blocks, and circles that keep layout stable while content loads.

## Usage

```tsx
import { Skeleton } from "./packages/skeleton/index.ts";

<Skeleton variant="text" lines={3} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'block' \| 'circle'` | `'text'` | Shape of each bar. |
| `lines` | `number` | `1` | Number of bars (1-10). |
| `width` | `string` | – | CSS length like `12rem` or `60%`. |
| `height` | `string` | – | CSS length like `12rem` or `60%`. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- The group is `aria-hidden="true"`; pair with a visually hidden or announced loading label.

## Styling

Copy `bricks-css` (tokens, base, and `components/skeleton.css`) into your app and import them once. This component renders the same `.bb-skeleton` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- unknown `variant` or `lines` outside 1-10 throws `RangeError`
- invalid `width`/`height` CSS length throws `TypeError`
