# divider (React)

Horizontal rule, or a labelled semantic separator when `label` is provided.

## Usage

```tsx
import { Divider } from "./packages/divider/index.ts";

<Divider />
<Divider label="Or" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | – | When set renders a labelled separator instead of `<hr>`. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Plain mode renders `<hr>`; labelled mode uses `role="separator"` with `aria-label` and an `aria-hidden` text span.

## Styling

Copy `bricks-css` (tokens, base, and `components/divider.css`) into your app and import them once. This component renders the same `.bb-divider` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- empty or non-string `label` throws `TypeError`
