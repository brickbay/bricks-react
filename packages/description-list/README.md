# description-list (React)

Term/description pairs rendered as an accessible `<dl>`.

## Usage

```tsx
import { DescriptionList } from "./packages/description-list/index.ts";

<DescriptionList items={[{ term: "Plan", description: "Pro" }, { term: "Seats", description: "12" }]} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `DescriptionItem[]` (`{ term, description }`) | required | Pairs to render. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Uses `<dl>` with `<dt>`/`<dd>` inside a `<div>` grouping per pair.

## Styling

Copy `bricks-css` (tokens, base, and `components/description-list.css`) into your app and import them once. This component renders the same `.bb-description-list` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- empty or non-array `items` throws `TypeError`
- an item with an empty `term` or non-string `description` throws `TypeError`
