# empty-state (React)

Placeholder for empty lists, search results, and first-run screens with icon, explanation, and actions.

## Usage

```tsx
import { EmptyState } from "./packages/empty-state/index.ts";

<EmptyState
  title="No projects"
  description="Create your first project to get started."
  iconName="search"
  actions={<Button label="New project" variant="primary" />}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | required | Primary message. |
| `description` | `string` | – | Supporting text. |
| `iconName` | `string` | – | Icon name from the bricks icon set (see `icons/index.tsx`). |
| `actions` | `ReactNode` | – | Action buttons/links. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Icon is decorative (`aria-hidden`); the title carries the message.

## Styling

Copy `bricks-css` (tokens, base, and `components/empty-state.css`) into your app and import them once. This component renders the same `.bb-empty-state` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- missing or empty `title` throws `TypeError`
- non-string `description` throws `TypeError`
- unknown `iconName` throws `RangeError`
