# toast (React)

Transient action feedback with tones, `role="status"`/`role="alert"`, icon, and a dismiss button.

## Usage

```tsx
import { Toast } from "./packages/toast/index.ts";

<Toast tone="success" title="Saved" onDismiss={() => setToast(null)}>
  Your changes are stored.
</Toast>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | Tone modifier and icon. |
| `title` | `string` | – | Optional lead-in line. |
| `children` | `ReactNode` | required | Body content. |
| `id` | `string` | – | Optional valid HTML id. |
| `dismissible` | `boolean` | `true` | Renders the dismiss button. |
| `dismissLabel` | `string` | `'Dismiss'` | `aria-label` for the dismiss button. |
| `onDismiss` | `() => void` | – | Called when the dismiss button is clicked. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- `info`/`success` use `role="status"`; `warning`/`danger` use `role="alert"`; the dismiss button carries `aria-label` and `data-bb-toast-dismiss`.

## Styling

Copy `bricks-css` (tokens, base, and `components/toast.css`) into your app and import them once. This component renders the same `.bb-toast` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- unknown `tone` throws `RangeError`
- empty `title` or `dismissLabel`, invalid `id`, or non-boolean `dismissible` throws `TypeError`
