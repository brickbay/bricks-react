# field (React)

Accessible form-field wrapper that computes `aria-describedby` and `aria-invalid` and hands them to a render-prop control.

## Usage

```tsx
import { Field } from "./packages/field/index.ts";
import { Input } from "./packages/input/index.ts";

<Field
  id="email"
  label="Email"
  hint="We never share it."
  error={error}
  required
  control={(aria) => <Input id={aria.id} describedBy={aria.describedBy} invalid={aria.invalid} required={aria.required} />}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id; hint/error ids derive from it (`${id}-hint`, `${id}-error`). |
| `label` | `string` | required | Label text. |
| `hint` | `string` | `''` | Helper text rendered as `<p class="bb-field__hint">`. |
| `error` | `string` | `''` | Error text rendered with `role="alert"`; presence marks the field invalid. |
| `required` | `boolean` | `false` | Adds a `*` indicator and passes `required` to the control. |
| `control` | `(aria: FieldAria) => ReactNode` | required | Render prop receiving `{ id, describedBy, invalid, required }`. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- `<label for>` matches the control id; `aria-describedby` joins the hint and error ids; the error uses `role="alert"`.

## Styling

Copy `bricks-css` (tokens, base, and `components/field.css`) into your app and import them once. This component renders the same `.bb-field` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- invalid HTML `id` or blank `label` throws `TypeError`
- non-string `hint`/`error` throws `TypeError`
- non-function `control` throws `TypeError`
