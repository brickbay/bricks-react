# dialog (React)

Modal dialog on the native `<dialog>` element using `showModal()`/`close()`, with controlled and uncontrolled open state.

## Usage

```tsx
import { Dialog } from "./packages/dialog/index.ts";

<Dialog id="confirm" title="Delete project?" open={open} onOpenChange={setOpen} footer={<Button label="Delete" variant="danger" />}>
  This cannot be undone.
</Dialog>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id; the title uses `${id}-title`. |
| `title` | `string` | required | Dialog heading (`<h2>`), referenced by `aria-labelledby`. |
| `children` | `ReactNode` | required | Body content. |
| `footer` | `ReactNode` | – | Optional `<footer>` with actions. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Panel width modifier. |
| `open` | `boolean` | – | Controlled open state. |
| `defaultOpen` | `boolean` | `false` | Uncontrolled initial open state. |
| `onOpenChange` | `(open: boolean) => void` | – | Called when open state changes. |
| `closeLabel` | `string` | `'Close'` | `aria-label` for the close button. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Native `<dialog>` provides the modal focus trap, Escape handling, and backdrop; `aria-labelledby` points at the title.
- The close control is a `<form method="dialog">` submit button with `aria-label`.

## Styling

Copy `bricks-css` (tokens, base, and `components/dialog.css`) into your app and import them once. This component renders the same `.bb-dialog` classes as the HTML brick; pass `className` to extend the root element.

## Behavior (bricks-js)

Open state is managed by `useOverlay()` (wrapping `createOverlay` from `@brickbay/bricks-js-overlay`). The hook syncs the `open` prop/`defaultOpen` with the native `<dialog>` via `showModal()` / `close()` in an effect, and native `close` events (Escape, form submission) feed back into the controller and call `onOpenChange(false)`.

## Failure modes

- missing or empty `title`, empty `closeLabel`, non-boolean `open`, or invalid HTML `id` throws `TypeError`
- unknown `size` throws `RangeError`
