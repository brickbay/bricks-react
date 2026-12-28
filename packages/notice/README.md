# notice (React)

Inline callout with tones, an icon, `role="status"`/`role="alert"`, and a title line.

## Usage

```tsx
import { Notice } from "./packages/notice/index.ts";

<Notice tone="warning" title="Storage almost full">
  <p>Upgrade your plan to keep syncing.</p>
</Notice>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Tone modifier and icon. |
| `title` | `string` | – | Optional bold lead-in line. |
| `children` | `ReactNode` | required | Body content. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- `info`/`success` use `role="status"`; `warning`/`danger` use `role="alert"` so changes are announced.

## Styling

Copy `bricks-css` (tokens, base, and `components/notice.css`) into your app and import them once. This component renders the same `.bb-notice` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- unknown `tone` throws `RangeError`
- empty or non-string `title` throws `TypeError`
