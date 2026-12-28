# panel (React)

Bordered surface grouping related content with an optional heading and footer.

## Usage

```tsx
import { Panel } from "./packages/panel/index.ts";

<Panel id="billing" title="Billing" footer={<Button label="Save" />}>
  <p>Plan and payment details.</p>
</Panel>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | – | Heading rendered as `<h2>`; the section points at it with `aria-labelledby`. |
| `children` | `ReactNode` | required | Body content. |
| `footer` | `ReactNode` | – | Optional footer content. |
| `id` | `string` | – | Section id; when titled without one an id is generated. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- The section references its heading through `aria-labelledby="${id}-title"`.

## Styling

Copy `bricks-css` (tokens, base, and `components/panel.css`) into your app and import them once. This component renders the same `.bb-panel` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- missing or non-string `children` throws `TypeError`
- blank or non-string `title` throws `TypeError`
- invalid `id` throws `TypeError`
