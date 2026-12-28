# list (React)

Ordered or unordered list with an empty fallback message.

## Usage

```tsx
import { List } from "./packages/list/index.ts";

<List items={["Ada", "Grace"]} ordered />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `Array<string \| number>` | required | List entries. |
| `ordered` | `boolean` | `false` | Renders `<ol>` with `bb-list--ordered`. |
| `empty` | `string` | `'No items'` | Shown as `<p class="bb-list__empty">` when empty. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Native `<ul>`/`<ol>` list semantics.

## Styling

Copy `bricks-css` (tokens, base, and `components/list.css`) into your app and import them once. This component renders the same `.bb-list` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- non-array `items` or non-string/number entries throw `TypeError`
- non-string `empty` throws `TypeError`
