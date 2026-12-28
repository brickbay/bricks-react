# table (React)

Row data in a scrollable, keyboard-accessible region with column alignment and an empty state.

## Usage

```tsx
import { Table } from "./packages/table/index.ts";

<Table
  caption="Invoices"
  columns={[{ key: "id", label: "ID" }, { key: "amount", label: "Amount", numeric: true }]}
  rows={[{ id: "INV-1", amount: 42 }]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `caption` | `string` | – | Table caption; also the region's `aria-label`. |
| `columns` | `TableColumn[]` (`{ key, label, numeric?, render? }`) | required | Column definitions; `render(value, row)` returns a `ReactNode`. |
| `rows` | `TableRow[]` (`Record<string, unknown>`) | required | Row data. |
| `empty` | `string` | `'No data'` | Text for the empty row spanning all columns. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Wrapper is `role="region"` with `tabindex="0"` and `aria-label`; `<th scope="col">` for headers.

## Styling

Copy `bricks-css` (tokens, base, and `components/table.css`) into your app and import them once. This component renders the same `.bb-table` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- empty or malformed `columns` throws `TypeError`
- non-array `rows` or non-string `empty` throws `TypeError`
