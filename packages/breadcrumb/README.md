# breadcrumb (React)

Accessible breadcrumb trail with linked ancestors and an `aria-current="page"` last item.

## Usage

```tsx
import { Breadcrumb } from "./packages/breadcrumb/index.ts";

<Breadcrumb
  items={[{ label: "Home", href: "/" }, { label: "Docs", href: "/docs" }, { label: "Intro" }]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` (`{ label, href? }`) | required | Ordered trail; the last item gets `aria-current="page"`. |
| `ariaLabel` | `string` | `'Breadcrumb'` | Accessible name for the `<nav>`. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Uses `<nav aria-label>` + `<ol>`; separators are `aria-hidden`; the trailing item is marked `aria-current="page"`.

## Styling

Copy `bricks-css` (tokens, base, and `components/breadcrumb.css`) into your app and import them once. This component renders the same `.bb-breadcrumb` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- empty or non-array `items` throws `TypeError`
- an item with an empty label or a script URL (`javascript:`, `vbscript:`) `href` throws `TypeError`
- empty `ariaLabel` throws `TypeError`
