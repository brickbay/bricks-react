# pagination (React)

Windowed page navigator with current-page marker, ellipsis gaps, and Previous/Next edges. Exports `paginationWindow`.

## Usage

```tsx
import { Pagination } from "./packages/pagination/index.ts";

<Pagination current={5} total={20} hrefFor={(page) => `/items?page=${page}`} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `current` | `number` | required | Active page (1-based). |
| `total` | `number` | required | Total pages. |
| `hrefFor` | `(page: number) => string` | – | Returns a link href; without it pages render buttons with `data-page`. |
| `siblingCount` | `number` | `1` | Pages shown on each side of the current page (0-3). |
| `ariaLabel` | `string` | `'Pagination'` | Accessible name for the `<nav>`. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- `<nav aria-label>` wrapping a `<ul>`; the current page is a span with `aria-current="page"`; disabled edges use `aria-disabled="true"`.

## Styling

Copy `bricks-css` (tokens, base, and `components/pagination.css`) into your app and import them once. This component renders the same `.bb-pagination` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- non-integer or out-of-range `current`, `total`, or `siblingCount` throws `RangeError`
- non-function `hrefFor` or empty `ariaLabel` throws `TypeError`
- `hrefFor` returning an empty string or script URL throws `TypeError`
