# section-heading (React)

Section heading at level 2-4 with optional eyebrow, description, anchor id, and actions.

## Usage

```tsx
import { SectionHeading } from "./packages/section-heading/index.ts";

<SectionHeading id="members" level={3} eyebrow="Team" title="Members" actions={<a href="/invite">Invite</a>} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | required | Heading text. |
| `level` | `2 \| 3 \| 4` | `2` | Heading level (`<h2>`-`<h4>`). |
| `id` | `string` | – | Anchor id on the heading element. |
| `eyebrow` | `string` | – | Small lead-in label above the title. |
| `description` | `string` | – | Supporting sentence. |
| `actions` | `ReactNode` | – | Action area. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Heading levels are explicit; keep the document outline sensible.

## Styling

Copy `bricks-css` (tokens, base, and `components/section-heading.css`) into your app and import them once. This component renders the same `.bb-section-heading` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- missing or empty `title` throws `TypeError`
- `level` outside 2-4 throws `RangeError`
- invalid `id` or non-string `eyebrow`/`description` throws `TypeError`
