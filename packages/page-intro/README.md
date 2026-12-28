# page-intro (React)

Page header with a single `<h1>`, short description, and optional action area.

## Usage

```tsx
import { PageIntro } from "./packages/page-intro/index.ts";

<PageIntro title="Projects" description="Everything your team ships." actions={<Button label="New project" variant="primary" />} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | required | Page title rendered as `<h1>`. |
| `description` | `string` | – | Supporting sentence. |
| `actions` | `ReactNode` | – | Buttons/links aligned to the right. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Exactly one `<h1>` per page when used at the top of a view.

## Styling

Copy `bricks-css` (tokens, base, and `components/page-intro.css`) into your app and import them once. This component renders the same `.bb-page-intro` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- missing or empty `title` throws `TypeError`
- non-string `description` throws `TypeError`
