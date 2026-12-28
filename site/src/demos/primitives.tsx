import type { ReactElement } from "react";
import {
  Avatar,
  AVATAR_SIZES,
  AVATAR_STATUSES,
} from "../../../packages/avatar/index.ts";
import type { AvatarSize, AvatarStatus } from "../../../packages/avatar/index.ts";
import { Badge, BADGE_TONES } from "../../../packages/badge/index.ts";
import type { BadgeTone } from "../../../packages/badge/index.ts";
import {
  Button,
  BUTTON_SIZES,
  BUTTON_TYPES,
  BUTTON_VARIANTS,
} from "../../../packages/button/index.ts";
import type { ButtonSize, ButtonType, ButtonVariant } from "../../../packages/button/index.ts";
import { Divider } from "../../../packages/divider/index.ts";
import { EmptyState } from "../../../packages/empty-state/index.ts";
import {
  IconButton,
  ICON_BUTTON_SIZES,
  ICON_BUTTON_TYPES,
  ICON_BUTTON_VARIANTS,
} from "../../../packages/icon-button/index.ts";
import type {
  IconButtonSize,
  IconButtonType,
  IconButtonVariant,
} from "../../../packages/icon-button/index.ts";
import { Kbd } from "../../../packages/kbd/index.ts";
import { PageIntro } from "../../../packages/page-intro/index.ts";
import { Panel } from "../../../packages/panel/index.ts";
import {
  SectionHeading,
  SECTION_HEADING_LEVELS,
} from "../../../packages/section-heading/index.ts";
import type { SectionHeadingLevel } from "../../../packages/section-heading/index.ts";
import { Skeleton, SKELETON_VARIANTS } from "../../../packages/skeleton/index.ts";
import type { SkeletonVariant } from "../../../packages/skeleton/index.ts";
import { Spinner, SPINNER_SIZES } from "../../../packages/spinner/index.ts";
import type { SpinnerSize } from "../../../packages/spinner/index.ts";
import { TextLink, TEXT_LINK_VARIANTS } from "../../../packages/text-link/index.ts";
import type { TextLinkVariant } from "../../../packages/text-link/index.ts";
import { ICON_NAMES } from "../../../icons/index.tsx";
import type { Demo, DemoProps } from "../types.ts";
import { enumOptions } from "../types.ts";
import {
  bool,
  boolAttr,
  importBrick,
  jsx,
  optAttr,
  q,
  sel,
  snippet,
  str,
  text,
  x,
} from "../values.ts";

// --------------------------------------------------------------------- button

function ButtonDemo({ values }: DemoProps): ReactElement {
  return (
    <Button
      label={text(values, "label", "Deploy")}
      variant={sel<ButtonVariant>(values, "variant", "default")}
      size={sel<ButtonSize>(values, "size", "md")}
      type={sel<ButtonType>(values, "type", "button")}
      disabled={bool(values, "disabled")}
      loading={bool(values, "loading")}
      ariaLabel={optAttr(values, "ariaLabel") ? str(values, "ariaLabel") : undefined}
    />
  );
}

const button: Demo = {
  id: "button",
  title: "Button",
  family: "primitives",
  description:
    "Action button with variants, sizes, disabled and loading states. Renders bb-button with a bb-button__label span and sets aria-busy while loading.",
  defaults: {
    label: "Deploy",
    variant: "",
    size: "",
    type: "",
    disabled: false,
    loading: false,
    ariaLabel: "",
  },
  controls: [
    { kind: "text", prop: "label", label: "Visible label" },
    { kind: "select", prop: "variant", label: "Variant", options: enumOptions(BUTTON_VARIANTS) },
    { kind: "select", prop: "size", label: "Size", options: enumOptions(BUTTON_SIZES) },
    { kind: "select", prop: "type", label: "Button type", options: enumOptions(BUTTON_TYPES) },
    { kind: "boolean", prop: "disabled", label: "disabled" },
    { kind: "boolean", prop: "loading", label: "loading" },
    { kind: "text", prop: "ariaLabel", label: "ariaLabel", placeholder: "(optional)" },
  ],
  props: [
    { name: "label", type: "string", description: "Button text, rendered in .bb-button__label. Must be non-empty." },
    { name: "variant", type: '"default" | "primary" | "danger" | "ghost"', default: '"default"', description: "Visual variant (BUTTON_VARIANTS)." },
    { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Control size (BUTTON_SIZES)." },
    { name: "type", type: '"button" | "submit" | "reset"', default: '"button"', description: "Native button type (BUTTON_TYPES)." },
    { name: "disabled", type: "boolean", default: "false", description: "Disables the button (also disabled while loading)." },
    { name: "loading", type: "boolean", default: "false", description: "Shows the .bb-button__spinner and sets aria-busy=\"true\"." },
    { name: "ariaLabel", type: "string", default: "undefined", description: "Optional aria-label override." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: ButtonDemo,
  code: (v) =>
    snippet(
      [importBrick("Button", "button")],
      jsx("Button", [
        ["label", q(text(v, "label", "Deploy"))],
        ["variant", optAttr(v, "variant")],
        ["size", optAttr(v, "size")],
        ["type", optAttr(v, "type")],
        ["disabled", boolAttr(v, "disabled")],
        ["loading", boolAttr(v, "loading")],
        ["ariaLabel", optAttr(v, "ariaLabel")],
      ]),
    ),
};

// ---------------------------------------------------------------- icon-button

function IconButtonDemo({ values }: DemoProps): ReactElement {
  return (
    <IconButton
      icon={text(values, "icon", "plus")}
      label={text(values, "label", "Add item")}
      variant={sel<IconButtonVariant>(values, "variant", "default")}
      size={sel<IconButtonSize>(values, "size", "md")}
      type={sel<IconButtonType>(values, "type", "button")}
      disabled={bool(values, "disabled")}
      loading={bool(values, "loading")}
      pressed={bool(values, "pressed") ? true : undefined}
    />
  );
}

const iconButton: Demo = {
  id: "icon-button",
  title: "IconButton",
  family: "primitives",
  description:
    "Icon-only button for toolbars and close actions. The icon comes from the shared inline SVG helper; label becomes the accessible name and a boolean pressed adds aria-pressed.",
  defaults: {
    icon: "plus",
    label: "Add item",
    variant: "",
    size: "",
    type: "",
    disabled: false,
    loading: false,
    pressed: false,
  },
  controls: [
    { kind: "select", prop: "icon", label: "Icon name", options: ICON_NAMES.map((name) => ({ value: name, label: name })) },
    { kind: "text", prop: "label", label: "Accessible label" },
    { kind: "select", prop: "variant", label: "Variant", options: enumOptions(ICON_BUTTON_VARIANTS) },
    { kind: "select", prop: "size", label: "Size", options: enumOptions(ICON_BUTTON_SIZES) },
    { kind: "select", prop: "type", label: "Button type", options: enumOptions(ICON_BUTTON_TYPES) },
    { kind: "boolean", prop: "disabled", label: "disabled" },
    { kind: "boolean", prop: "loading", label: "loading" },
    { kind: "boolean", prop: "pressed", label: "pressed (toggle)" },
  ],
  props: [
    { name: "icon", type: "string", description: "Icon name from the bricks icon set (e.g. \"plus\", \"search\", \"x\")." },
    { name: "label", type: "string", description: "Accessible name, rendered as aria-label. Must be non-empty." },
    { name: "variant", type: '"default" | "primary" | "danger" | "ghost"', default: '"default"', description: "Visual variant (ICON_BUTTON_VARIANTS)." },
    { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Control and icon size (ICON_BUTTON_SIZES: 14/16/20px)." },
    { name: "type", type: '"button" | "submit" | "reset"', default: '"button"', description: "Native button type (ICON_BUTTON_TYPES)." },
    { name: "disabled", type: "boolean", default: "false", description: "Disables the button (also disabled while loading)." },
    { name: "loading", type: "boolean", default: "false", description: "Swaps the icon for a spinner and sets aria-busy=\"true\"." },
    { name: "pressed", type: "boolean | undefined", default: "undefined", description: "When defined, sets aria-pressed for toggle buttons." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: IconButtonDemo,
  code: (v) =>
    snippet(
      [importBrick("IconButton", "icon-button")],
      jsx("IconButton", [
        ["icon", q(text(v, "icon", "plus"))],
        ["label", q(text(v, "label", "Add item"))],
        ["variant", optAttr(v, "variant")],
        ["size", optAttr(v, "size")],
        ["type", optAttr(v, "type")],
        ["disabled", boolAttr(v, "disabled")],
        ["loading", boolAttr(v, "loading")],
        ["pressed", bool(v, "pressed") ? x("true") : false],
      ]),
    ),
};

// ---------------------------------------------------------------------- badge

function BadgeDemo({ values }: DemoProps): ReactElement {
  return <Badge label={text(values, "label", "Beta")} tone={sel<BadgeTone>(values, "tone", "neutral")} />;
}

const badge: Demo = {
  id: "badge",
  title: "Badge",
  family: "primitives",
  description:
    "Compact status or category label in five semantic tones, rendered as a bb-badge span.",
  defaults: { label: "Beta", tone: "" },
  controls: [
    { kind: "text", prop: "label", label: "Label" },
    { kind: "select", prop: "tone", label: "Tone", options: enumOptions(BADGE_TONES) },
  ],
  props: [
    { name: "label", type: "string", description: "Badge text. Must be non-empty." },
    { name: "tone", type: '"neutral" | "info" | "success" | "warning" | "danger"', default: '"neutral"', description: "Semantic tone (BADGE_TONES)." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: BadgeDemo,
  code: (v) =>
    snippet(
      [importBrick("Badge", "badge")],
      jsx("Badge", [
        ["label", q(text(v, "label", "Beta"))],
        ["tone", optAttr(v, "tone")],
      ]),
    ),
};

// --------------------------------------------------------------------- avatar

function AvatarDemo({ values }: DemoProps): ReactElement {
  return (
    <Avatar
      name={text(values, "name", "Ada Lovelace")}
      size={sel<AvatarSize>(values, "size", "md")}
      status={optAttr(values, "status") ? (str(values, "status") as AvatarStatus) : undefined}
    />
  );
}

const avatar: Demo = {
  id: "avatar",
  title: "Avatar",
  family: "primitives",
  description:
    "User avatar with an initials fallback, three sizes, and an optional presence status dot. Pass src together with alt for an image avatar.",
  defaults: { name: "Ada Lovelace", size: "", status: "" },
  controls: [
    { kind: "text", prop: "name", label: "Name (initials fallback + label)" },
    { kind: "select", prop: "size", label: "Size", options: enumOptions(AVATAR_SIZES) },
    {
      kind: "select",
      prop: "status",
      label: "Status",
      options: [{ value: "", label: "(none)" }, ...AVATAR_STATUSES.map((s) => ({ value: s, label: s }))],
    },
  ],
  props: [
    { name: "src", type: "string", default: "undefined", description: "Image URL. Requires alt to be a non-empty string; omit src to render the initials fallback." },
    { name: "alt", type: "string", default: "undefined", description: "Alt text for the image (required when src is set); also used as the fallback label." },
    { name: "name", type: "string", default: "undefined", description: "Display name; up to two initials are rendered when src is absent." },
    { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Avatar size (AVATAR_SIZES)." },
    { name: "status", type: '"online" | "offline" | "busy" | "away"', default: "undefined", description: "Presence dot (AVATAR_STATUSES) and data-bb-status attribute." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: AvatarDemo,
  code: (v) =>
    snippet(
      [importBrick("Avatar", "avatar")],
      jsx("Avatar", [
        ["name", q(text(v, "name", "Ada Lovelace"))],
        ["size", optAttr(v, "size")],
        ["status", optAttr(v, "status")],
      ]),
    ),
};

// ------------------------------------------------------------------------ kbd

function KbdDemo({ values }: DemoProps): ReactElement {
  return <Kbd keys={text(values, "keys", "Shift + K")} />;
}

const kbd: Demo = {
  id: "kbd",
  title: "Kbd",
  family: "primitives",
  description:
    "Keyboard shortcut key caps. A string is split on \"+\" into separate bb-kbd caps joined by a plus sign; pass an array to control the keys explicitly.",
  defaults: { keys: "Shift + K" },
  controls: [{ kind: "text", prop: "keys", label: "Keys (split on +)" }],
  props: [
    { name: "keys", type: "string | string[]", description: "Shortcut notation; a string is split on \"+\" and trimmed. Each key must be non-empty." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the .bb-kbd-group root." },
  ],
  component: KbdDemo,
  code: (v) =>
    snippet(
      [importBrick("Kbd", "kbd")],
      jsx("Kbd", [["keys", q(text(v, "keys", "Shift + K"))]]),
    ),
};

// -------------------------------------------------------------------- divider

function DividerDemo({ values }: DemoProps): ReactElement {
  const label = str(values, "label").trim();
  return <Divider label={label === "" ? undefined : label} />;
}

const divider: Demo = {
  id: "divider",
  title: "Divider",
  family: "primitives",
  description:
    "Separates content with a plain hr, or a labelled role=\"separator\" with the label echoed in a bb-divider__label span.",
  defaults: { label: "" },
  controls: [{ kind: "text", prop: "label", label: "Label", placeholder: "(empty = plain rule)" }],
  props: [
    { name: "label", type: "string", default: "undefined", description: "Optional label; when set renders a labelled separator instead of an hr. Must be non-empty when provided." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: DividerDemo,
  code: (v) => {
    const label = str(v, "label").trim();
    const element =
      label === ""
        ? jsx("Divider", [])
        : jsx("Divider", [["label", q(label)]]);
    return snippet([importBrick("Divider", "divider")], element);
  },
};

// ------------------------------------------------------------------ text-link

function TextLinkDemo({ values }: DemoProps): ReactElement {
  const raw = str(values, "href", "#");
  const safe = raw.trim() === "" || /^(javascript|vbscript):/i.test(raw.trim()) ? "#" : raw;
  return (
    <TextLink
      href={safe}
      variant={sel<TextLinkVariant>(values, "variant", "default")}
      external={bool(values, "external")}
      current={bool(values, "current")}
    >
      {text(values, "children", "Read the docs")}
    </TextLink>
  );
}

const textLink: Demo = {
  id: "text-link",
  title: "TextLink",
  family: "primitives",
  description:
    "Inline navigation link with safe href validation, optional external-link attributes, and a current-page aria-current. Variants: default and subtle.",
  defaults: { children: "Read the docs", href: "https://brickbay.github.io/bricks-react/", variant: "", external: false, current: false },
  controls: [
    { kind: "text", prop: "children", label: "Link text" },
    { kind: "text", prop: "href", label: "href" },
    { kind: "select", prop: "variant", label: "Variant", options: enumOptions(TEXT_LINK_VARIANTS) },
    { kind: "boolean", prop: "external", label: "external (target=_blank)" },
    { kind: "boolean", prop: "current", label: "current (aria-current)" },
  ],
  props: [
    { name: "href", type: "string", description: "Link target. Must be non-empty and not a javascript:/vbscript: URL." },
    { name: "children", type: "ReactNode", description: "Link content." },
    { name: "variant", type: '"default" | "subtle"', default: '"default"', description: "Visual variant (TEXT_LINK_VARIANTS)." },
    { name: "external", type: "boolean", default: "false", description: "Adds target=\"_blank\" and rel=\"noopener noreferrer\"." },
    { name: "current", type: "boolean", default: "false", description: "Sets aria-current=\"page\"." },
    { name: "ariaLabel", type: "string", default: "undefined", description: "Optional aria-label override." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: TextLinkDemo,
  code: (v) =>
    snippet(
      [importBrick("TextLink", "text-link")],
      jsx(
        "TextLink",
        [
          ["href", q(str(v, "href") || "#")],
          ["variant", optAttr(v, "variant")],
          ["external", boolAttr(v, "external")],
          ["current", boolAttr(v, "current")],
        ],
        text(v, "children", "Read the docs"),
      ),
    ),
};

// ---------------------------------------------------------------------- panel

function PanelDemo({ values }: DemoProps): ReactElement {
  const title = str(values, "title").trim();
  const footer = str(values, "footer").trim();
  return (
    <Panel
      title={title === "" ? undefined : title}
      footer={footer === "" ? undefined : <Button label={footer} variant="ghost" />}
    >
      <p>{text(values, "body", "Panel content goes here.")}</p>
    </Panel>
  );
}

const panel: Demo = {
  id: "panel",
  title: "Panel",
  family: "primitives",
  description:
    "Bordered surface grouping related content, with an optional heading (auto-wired aria-labelledby) and an optional footer.",
  defaults: { title: "Deployment", body: "Panel content goes here.", footer: "View logs" },
  controls: [
    { kind: "text", prop: "title", label: "Title", placeholder: "(empty = no header)" },
    { kind: "text", prop: "body", label: "Body text" },
    { kind: "text", prop: "footer", label: "Footer button label", placeholder: "(empty = no footer)" },
  ],
  props: [
    { name: "title", type: "string", default: "undefined", description: "Optional heading; generates the section id when id is omitted. Must be non-empty when provided." },
    { name: "children", type: "ReactNode", description: "Panel body content." },
    { name: "footer", type: "ReactNode", default: "undefined", description: "Optional footer content." },
    { name: "id", type: "string", default: "auto (bb-panel-N)", description: "Section id (valid HTML id); used to derive the heading id." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: PanelDemo,
  code: (v) => {
    const title = str(v, "title").trim();
    const footer = str(v, "footer").trim();
    return snippet(
      [importBrick("Panel", "panel"), importBrick("Button", "button")],
      jsx(
        "Panel",
        [
          ["title", title === "" ? false : q(title)],
          ["footer", footer === "" ? false : x(`<Button label=${q(footer)} variant="ghost" />`)],
        ],
        `<p>${text(v, "body", "Panel content goes here.")}</p>`,
      ),
    );
  },
};

// ------------------------------------------------------------- section-heading

function SectionHeadingDemo({ values }: DemoProps): ReactElement {
  const eyebrow = str(values, "eyebrow").trim();
  const description = str(values, "description").trim();
  return (
    <SectionHeading
      title={text(values, "title", "Billing")}
      level={Number(sel<string>(values, "level", "2")) as SectionHeadingLevel}
      eyebrow={eyebrow === "" ? undefined : eyebrow}
      description={description === "" ? undefined : description}
      actions={bool(values, "action") ? <Button label="Manage" variant="primary" /> : undefined}
    />
  );
}

const sectionHeading: Demo = {
  id: "section-heading",
  title: "SectionHeading",
  family: "primitives",
  description:
    "Section heading at level 2, 3, or 4 with an optional eyebrow, description, anchor id, and action slot.",
  defaults: { title: "Billing", level: "2", eyebrow: "Settings", description: "Manage your plan and invoices.", action: false },
  controls: [
    { kind: "text", prop: "title", label: "Title" },
    { kind: "select", prop: "level", label: "Level", options: SECTION_HEADING_LEVELS.map((level) => ({ value: String(level), label: `h${level}` })) },
    { kind: "text", prop: "eyebrow", label: "Eyebrow", placeholder: "(optional)" },
    { kind: "text", prop: "description", label: "Description", placeholder: "(optional)" },
    { kind: "boolean", prop: "action", label: "Action button" },
  ],
  props: [
    { name: "title", type: "string", description: "Heading text, rendered as h2/h3/h4. Must be non-empty." },
    { name: "level", type: "2 | 3 | 4", default: "2", description: "Heading level (SECTION_HEADING_LEVELS)." },
    { name: "id", type: "string", default: "undefined", description: "Optional anchor id for the heading." },
    { name: "eyebrow", type: "string", default: "undefined", description: "Small kicker line above the title." },
    { name: "description", type: "string", default: "undefined", description: "Supporting sentence under the title." },
    { name: "actions", type: "ReactNode", default: "undefined", description: "Action slot rendered beside the heading." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: SectionHeadingDemo,
  code: (v) => {
    const level = sel<string>(v, "level", "2");
    return snippet(
      [importBrick("SectionHeading", "section-heading"), importBrick("Button", "button")],
      jsx("SectionHeading", [
        ["title", q(text(v, "title", "Billing"))],
        ["level", level === "2" ? false : x(level)],
        ["eyebrow", optAttr(v, "eyebrow")],
        ["description", optAttr(v, "description")],
        ["actions", bool(v, "action") ? x('<Button label="Manage" variant="primary" />') : false],
      ]),
    );
  },
};

// ------------------------------------------------------------------ page-intro

function PageIntroDemo({ values }: DemoProps): ReactElement {
  const description = str(values, "description").trim();
  return (
    <PageIntro
      title={text(values, "title", "Projects")}
      description={description === "" ? undefined : description}
      actions={bool(values, "action") ? <Button label="New project" variant="primary" /> : undefined}
    />
  );
}

const pageIntro: Demo = {
  id: "page-intro",
  title: "PageIntro",
  family: "primitives",
  description:
    "Top-of-page header with a single h1, a short description, and optional action buttons.",
  defaults: { title: "Projects", description: "Everything your team is shipping.", action: true },
  controls: [
    { kind: "text", prop: "title", label: "Title (h1)" },
    { kind: "text", prop: "description", label: "Description", placeholder: "(optional)" },
    { kind: "boolean", prop: "action", label: "Action button" },
  ],
  props: [
    { name: "title", type: "string", description: "Page title rendered as h1. Must be non-empty." },
    { name: "description", type: "string", default: "undefined", description: "Optional supporting sentence." },
    { name: "actions", type: "ReactNode", default: "undefined", description: "Optional action slot rendered to the right." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: PageIntroDemo,
  code: (v) =>
    snippet(
      [importBrick("PageIntro", "page-intro"), importBrick("Button", "button")],
      jsx("PageIntro", [
        ["title", q(text(v, "title", "Projects"))],
        ["description", optAttr(v, "description")],
        ["actions", bool(v, "action") ? x('<Button label="New project" variant="primary" />') : false],
      ]),
    ),
};

// -------------------------------------------------------------------- spinner

function SpinnerDemo({ values }: DemoProps): ReactElement {
  const label = str(values, "label").trim();
  return <Spinner label={label === "" ? undefined : label} size={sel<SpinnerSize>(values, "size", "md")} />;
}

const spinner: Demo = {
  id: "spinner",
  title: "Spinner",
  family: "primitives",
  description:
    "Short indeterminate loading indicator. Decorative (aria-hidden) by default; pass a label for role=\"status\" with visually hidden text.",
  defaults: { size: "", label: "" },
  controls: [
    { kind: "select", prop: "size", label: "Size", options: enumOptions(SPINNER_SIZES) },
    { kind: "text", prop: "label", label: "Status label", placeholder: "(empty = decorative)" },
  ],
  props: [
    { name: "label", type: "string", default: "undefined", description: "Screen-reader status text; adds role=\"status\" when provided." },
    { name: "size", type: '"sm" | "md" | "lg"', default: '"md"', description: "Spinner size (SPINNER_SIZES)." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: SpinnerDemo,
  code: (v) =>
    snippet(
      [importBrick("Spinner", "spinner")],
      jsx("Spinner", [
        ["label", str(v, "label").trim() === "" ? false : q(str(v, "label"))],
        ["size", optAttr(v, "size")],
      ]),
    ),
};

// ------------------------------------------------------------------- skeleton

const SKELETON_WIDTHS = [
  { value: "", label: "(auto)" },
  { value: "60%", label: "60%" },
  { value: "12rem", label: "12rem" },
  { value: "8rem", label: "8rem" },
  { value: "2.5rem", label: "2.5rem" },
];
const SKELETON_HEIGHTS = [
  { value: "", label: "(auto)" },
  { value: "1rem", label: "1rem" },
  { value: "2rem", label: "2rem" },
  { value: "4rem", label: "4rem" },
  { value: "6rem", label: "6rem" },
];

function SkeletonDemo({ values }: DemoProps): ReactElement {
  const width = str(values, "width");
  const height = str(values, "height");
  return (
    <Skeleton
      variant={sel<SkeletonVariant>(values, "variant", "text")}
      lines={Math.min(10, Math.max(1, Math.round(Number(values.lines) || 1)))}
      width={width === "" ? undefined : width}
      height={height === "" ? undefined : height}
    />
  );
}

const skeleton: Demo = {
  id: "skeleton",
  title: "Skeleton",
  family: "primitives",
  description:
    "Loading placeholder bars in text, block, or circle variants. Sizes must be positive CSS lengths like \"12rem\" or \"60%\".",
  defaults: { variant: "", lines: 3, width: "", height: "" },
  controls: [
    { kind: "select", prop: "variant", label: "Variant", options: enumOptions(SKELETON_VARIANTS) },
    { kind: "number", prop: "lines", label: "Lines (1-10)", min: 1, max: 10 },
    { kind: "select", prop: "width", label: "Width", options: SKELETON_WIDTHS },
    { kind: "select", prop: "height", label: "Height", options: SKELETON_HEIGHTS },
  ],
  props: [
    { name: "variant", type: '"text" | "block" | "circle"', default: '"text"', description: "Placeholder shape (SKELETON_VARIANTS)." },
    { name: "lines", type: "number", default: "1", description: "Number of bars, integer 1-10. Multi-line text shortens the last bar to 60%." },
    { name: "width", type: "string", default: "undefined", description: "CSS length (px/rem/em/%/ch/vw/vh) applied to each bar." },
    { name: "height", type: "string", default: "undefined", description: "CSS length applied to each bar." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the .bb-skeleton-group root." },
  ],
  component: SkeletonDemo,
  code: (v) =>
    snippet(
      [importBrick("Skeleton", "skeleton")],
      jsx("Skeleton", [
        ["variant", optAttr(v, "variant")],
        ["lines", Math.round(Number(v.lines) || 1) === 1 ? false : x(String(Math.min(10, Math.max(1, Math.round(Number(v.lines) || 1)))))],
        ["width", optAttr(v, "width")],
        ["height", optAttr(v, "height")],
      ]),
    ),
};

// ----------------------------------------------------------------- empty-state

function EmptyStateDemo({ values }: DemoProps): ReactElement {
  const description = str(values, "description").trim();
  const iconName = str(values, "iconName");
  return (
    <EmptyState
      title={text(values, "title", "No projects yet")}
      description={description === "" ? undefined : description}
      iconName={iconName === "" ? undefined : iconName}
      actions={bool(values, "action") ? <Button label="Create project" variant="primary" /> : undefined}
    />
  );
}

const emptyState: Demo = {
  id: "empty-state",
  title: "EmptyState",
  family: "primitives",
  description:
    "Placeholder for empty lists and first-run screens with an optional icon, explanation, and action buttons.",
  defaults: {
    title: "No projects yet",
    description: "Create your first project to see it here.",
    iconName: "search",
    action: true,
  },
  controls: [
    { kind: "text", prop: "title", label: "Title" },
    { kind: "text", prop: "description", label: "Description", placeholder: "(optional)" },
    {
      kind: "select",
      prop: "iconName",
      label: "Icon",
      options: [{ value: "", label: "(none)" }, ...ICON_NAMES.map((name) => ({ value: name, label: name }))],
    },
    { kind: "boolean", prop: "action", label: "Action button" },
  ],
  props: [
    { name: "title", type: "string", description: "Headline text. Must be non-empty." },
    { name: "description", type: "string", default: "undefined", description: "Optional explanation paragraph." },
    { name: "iconName", type: "string", default: "undefined", description: "Optional icon name from the shared icon set." },
    { name: "actions", type: "ReactNode", default: "undefined", description: "Optional action slot (buttons, links)." },
    { name: "className", type: "string", default: '""', description: "Extra classes appended to the root element." },
  ],
  component: EmptyStateDemo,
  code: (v) =>
    snippet(
      [importBrick("EmptyState", "empty-state"), importBrick("Button", "button")],
      jsx("EmptyState", [
        ["title", q(text(v, "title", "No projects yet"))],
        ["description", optAttr(v, "description")],
        ["iconName", optAttr(v, "iconName")],
        ["actions", bool(v, "action") ? x('<Button label="Create project" variant="primary" />') : false],
      ]),
    ),
};

export const PRIMITIVES_DEMOS: readonly Demo[] = [
  button,
  iconButton,
  badge,
  avatar,
  kbd,
  divider,
  textLink,
  panel,
  sectionHeading,
  pageIntro,
  spinner,
  skeleton,
  emptyState,
];
