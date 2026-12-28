# drawer (React)

Edge-anchored panel on the native `<dialog>` element (same structure as `dialog`), grading in from `left`, `right`, `top`, or `bottom`.

## Usage

```tsx
import { Drawer } from "./packages/drawer/index.ts";

<Drawer id="filters" title="Filters" side="left" open={open} onOpenChange={setOpen} footer={<Button label="Apply" />}>
  <p>Filter controls</p>
</Drawer>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id; the title uses `${id}-title`. |
| `title` | `string` | required | Drawer heading (`<h2>`), referenced by `aria-labelledby`. |
| `children` | `ReactNode` | required | Body content. |
| `footer` | `ReactNode` | – | Optional footer with actions. |
| `side` | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` | Edge the drawer slides from. |
| `open` | `boolean` | – | Controlled open state. |
| `defaultOpen` | `boolean` | `false` | Uncontrolled initial open state. |
| `onOpenChange` | `(open: boolean) => void` | – | Called when open state changes. |
| `closeLabel` | `string` | `'Close'` | `aria-label` for the close button. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Native `<dialog>` provides modal focus trapping, Escape handling, and backdrop; `aria-labelledby` points at the title.
- The close control is a `<form method="dialog">` submit button with `aria-label`.

## Styling

Copy `bricks-css` (tokens, base, and `components/drawer.css`) into your app and import them once. This component renders the same `.bb-drawer` classes as the HTML brick; pass `className` to extend the root element.

## Behavior (bricks-js)

Open state comes from `useOverlay()` (`createOverlay` in `@brickbay/bricks-js-overlay`); the component syncs it with the native dialog via `showModal()`/`close()` and feeds native `close` events (Escape, form submit) back into `onOpenChange(false)`.

## Failure modes

- invalid HTML `id`, blank `title`, empty `closeLabel`, or non-boolean `open` throws `TypeError`
- unknown `side` throws `RangeError`
