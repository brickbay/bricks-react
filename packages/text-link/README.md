# text-link (React)

Inline navigation link with safe href validation, external-link attributes, and a subtle variant.

## Usage

```tsx
import { TextLink } from "./packages/text-link/index.ts";

<TextLink href="/docs">Documentation</TextLink>
<TextLink href="https://example.com" external>External docs</TextLink>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | required | Link target; must be a non-script URL. |
| `children` | `ReactNode` | required | Link content. |
| `variant` | `'default' \| 'subtle'` | `'default'` | Style modifier. |
| `external` | `boolean` | `false` | Adds `target="_blank"` and `rel="noopener noreferrer"`. |
| `current` | `boolean` | `false` | Adds `aria-current="page"`. |
| `ariaLabel` | `string` | – | Accessible label override. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Native `<a>` semantics with `aria-current` for the current page.

## Styling

Copy `bricks-css` (tokens, base, and `components/text-link.css`) into your app and import them once. This component renders the same `.bb-text-link` classes as the HTML brick; pass `className` to extend the root element.

## Failure modes

- empty `href` or script URLs (`javascript:`, `vbscript:`) throw `TypeError`
- control characters in `href` throw `TypeError`
- unknown `variant` throws `RangeError`
