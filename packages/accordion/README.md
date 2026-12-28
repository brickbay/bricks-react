# accordion (React)

Expandable panels with heading/trigger/region markup, single or multiple open items, collapsible control, and Arrow/Home/End keyboard navigation.

## Usage

```tsx
import { Accordion } from "./packages/accordion/index.ts";

<Accordion
  id="faq"
  items={[
    { id: "shipping", label: "Shipping", content: <p>Ships in 2-3 days.</p> },
    { id: "returns", label: "Returns", content: <p>30-day returns.</p> },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | required | Valid HTML id; triggers/panels use `${id}-trigger-${item}` and `${id}-panel-${item}`. |
| `items` | `AccordionItem[]` (`{ id, label, content: ReactNode, disabled? }`) | required | Items to render; ids must be valid and unique. |
| `open` | `readonly string[]` | – | Controlled list of open item ids. |
| `defaultOpen` | `readonly string[]` | `[]` | Uncontrolled initial open ids. |
| `onOpenChange` | `(open: string[]) => void` | – | Called with the next open id list. |
| `multiple` | `boolean` | `false` | Allow several panels open at once. |
| `collapsible` | `boolean` | `true` | Allow closing the last open panel. |
| `className` | `string` | `''` | Extra classes appended to the root. |

## Accessibility

- Each trigger is a `<button>` in an `<h3 class="bb-accordion__heading">` with `aria-expanded` and `aria-controls`; each panel is `role="region"` with `aria-labelledby`.
- Closed panels carry the `hidden` attribute; open items get `bb-accordion__item--open`.
- ArrowDown/ArrowUp/Home/End move focus between triggers and skip disabled items.

## Styling

Copy `bricks-css` (tokens, base, and `components/accordion.css`) into your app and import them once. This component renders the same `.bb-accordion` classes as the HTML brick; pass `className` to extend the root element.

## Behavior (bricks-js)

Uses `useAccordion()` from `bricks-react/hooks`, which wraps `createAccordion` from `@brickbay/bricks-js-accordion`. The controller owns open state, single vs multiple mode, collapsible behaviour, and keyboard focus targets; the hook maps them to `getRootProps()`, `getItemProps(id)`, `getTriggerProps(id)`, and `getPanelProps(id)`.

## Failure modes

- empty `items`, duplicate or invalid item ids, or empty labels throw `TypeError`
- an `open` entry referencing an unknown item id throws `RangeError`
- invalid `id` throws `TypeError`
