# skip-link (React)

Skip-to-content link revealed on focus for keyboard users.

## Usage

```tsx
import { SkipLink } from "./packages/skip-link/index.ts";

<SkipLink target="#main" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `target` | `string` | `'#main'` | Id selector (`#...`) for the main region. |
| `label` | `string` | `'Skip to content'` | Link text. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- First focusable element on the page; the target should have `tabindex="-1"` or be a landmark.

## Styling

Copy `bricks-css` (tokens, base, and `components/skip-link.css`) into your app and import them once. This component renders the same `.bb-skip-link` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- `target` not matching an id selector throws `TypeError`
- empty `label` throws `TypeError`
