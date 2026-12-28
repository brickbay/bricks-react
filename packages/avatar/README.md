# avatar (React)

User/team avatar with required alt text for images, initials fallback, sizes, and an optional presence status dot.

## Usage

```tsx
import { Avatar } from "./packages/avatar/index.ts";

<Avatar src="/ada.png" alt="Ada Lovelace" size="lg" status="online" />
<Avatar name="Ada Lovelace" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | – | Image URL; requires `alt`. |
| `alt` | `string` | – | Image alt text (required with `src`). |
| `name` | `string` | – | Name used for initials when no image is set; also the fallback accessible name. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size modifier. |
| `status` | `'online' \| 'offline' \| 'busy' \| 'away'` | – | Presence dot and `data-bb-status`. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Images render `<img alt>`; the fallback span uses `role="img"` with `aria-label` set to the name.
- The status dot has `aria-label` equal to the status.

## Styling

Copy `bricks-css` (tokens, base, and `components/avatar.css`) into your app and import them once. This component renders the same `.bb-avatar` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- `src` without `alt` throws `TypeError`
- missing both `name` and `alt` throws `TypeError`
- unknown `size` or `status` throws `RangeError`
