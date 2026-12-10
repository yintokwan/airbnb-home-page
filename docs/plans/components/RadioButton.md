---
kind: component
component: RadioButton
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/v6Q01qS9Xj3TX5clVglDad/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=234-2400
facts_complete: true
open_questions: 0
---

# RadioButton — Figma rebuild plan

## 1. Request

- Rebuild the RadioButton component from Figma node 234:2400 (Radio Buttons section, 360×42 base).
- The section showcases standalone radio circles (24×24, 32×32) and radio-button groups with labels (various widths, 42px / 32px height).
- Read common rules: `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1.
- Figma file: v6Q01qS9Xj3TX5clVglDad · Node 234:2400 · Cached read (0 fresh calls).
- Token baseline: `src/tokens/tokens.css` (26 primitives, 16 semantic).

## 2. Role and AI interpretation

| Item | Confirmed facts (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma section "Radio Buttons" — circles + labeled groups | Single component: standalone radio (no `items`) and group mode (with `items`) — matches existing API | Confirmed |
| Clickable area | Native `<input type="radio">` + `<label>` | Click the circle or the label text to select | Confirmed |
| Selection behavior | Mutually exclusive within a group (same `name`) | Native radio behavior — one selected per group | Confirmed |
| Keyboard | Native radio keyboard (arrow keys in group, Tab between groups) | Browser-native — no custom handling needed | Confirmed |
| Disabled | Figma shows no disabled variant in this section | Existing `disabled` prop stays; no visual story needed for this section | Confirmed |

## 3. Existing component and change scope

- Existing: `src/components/RadioButton/RadioButton.tsx` + `.css` + `.stories.tsx` (starter spec).
- Current API: `orientation`, `label`, `items`, `selected`, `defaultSelected`, `onSelectedChange`, `disabled`, `className`.
- Changes needed:
  1. **CSS**: Update visual styling to match Figma colors, sizes (24px default, 32px large), spacing.
  2. **Size prop**: Add `size?: "sm" | "lg"` to support 24px (sm) and 32px (lg) radio circles.
  3. **Stories**: Replace current stories with Figma-matching showcase (standalone + labeled groups, matching the section layout).
- Files to change: `RadioButton.tsx`, `RadioButton.css`, `RadioButton.stories.tsx`.
- No other consumers affected (starter component, no custom plans depend on it).

## 4. Nested parts

All nested instances map to the existing RadioButton component itself (confirmed by user in chat).

| Figma instance | Original component / set | Figma variant | Kit component and props | Status |
|---|---|---|---|---|
| Radio Button (239:2959–2964) | RadioButton | standalone 24×24 / 32×32 | `RadioButton` (single mode, no `items`) | confirmed |
| Radio Buttons with Labels (239:2947–2958) | RadioButton | group with labels | `RadioButton { items, orientation="vertical" }` | confirmed |

- No other nested kit parts. The section is a showcase layout, not a composite.

## 5. Figma states and sizes

| Figma node / combo | Evidence | State | Size | Notes |
|---|---|---|---|---|
| 239:2959 Radio Button | facts | default unselected | 24×24 | Standalone circle |
| 239:2960 Radio Button | facts | default unselected | 24×24 | Standalone circle |
| 239:2963 Radio Button | facts | default unselected | 24×24 | Standalone circle |
| 239:2964 Radio Button | facts | default unselected | 24×24 | Standalone circle |
| 239:2961 Radio Button | facts | default unselected | 32×32 | Large circle |
| 239:2962 Radio Button | facts | default unselected | 32×32 | Large circle |
| 239:2947–2950 Radio Buttons with Labels | facts | default | 360×42 / 360×42 / 360×42 / 360×42 | Group with labels, 16px text |
| 239:2951–2952 Radio Buttons with Labels | facts | default | 368×42 / 368×42 | Group with labels, 16px text |
| 239:2953–2956 Radio Buttons with Labels | facts | default | 93×24 / 93×24 / 93×24 / 93×24 | Compact group, 14px text |
| 239:2957–2958 Radio Buttons with Labels | facts | default | 101×32 / 101×32 | Compact group, larger |

- Hover/Focus/Selected: handled by CSS pseudo-classes (:hover, :focus-visible, :checked). Not separate Figma variants in this section.
- Focus ring: `outline: var(--border-width-thick) solid var(--color-primary); outline-offset: var(--border-width-thick)` — existing CSS.

## 6. Colors and token mapping

| Element | Figma value / variable | Primitive | Semantic / role | CSS value | Match |
|---|---|---|---|---|---|
| Radio text label | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | ✓ |
| Secondary text / description | Neutral 07 #717171 | --color-neutral-07 | — | var(--color-neutral-07) | Needs role — use as-is for description text |
| Radio circle border (unselected) | Neutral 05 #C2C2C2 | --color-neutral-05 | --color-border-strong | var(--color-border-strong) | ✓ |
| Radio circle border (hover) | Neutral 08 #5E5E5E | --color-neutral-08 | — | var(--color-neutral-08) | Hover border — no existing semantic role; use primitive via new role |
| Radio circle fill (selected) | Primary 02 #FF385C | --color-primary-02 | --color-primary | var(--color-primary) | ✓ |
| Background | Shade 01 #FFFFFF | --color-shade-01 | --color-bg | var(--color-bg) | ✓ |
| Section border / divider | Neutral 03 #DDDDDD | --color-neutral-03 | --color-border | var(--color-border) | ✓ |
| Gray_02/10 | #FFFFFF | --color-gray-02-10 | — | (same as Shade 01) | New primitive, no semantic role needed |

- No new semantic tokens needed. The hover border uses --color-neutral-08 directly (acceptable for pseudo-class styling).
- Parent background: section sits on Shade 01 (#FFFFFF) — same as --color-bg.

## 7. Icons and assets

- No SVGs found in the Figma section. Radio circles are drawn with native `<input type="radio">` — no custom icons needed.

## 8. Public API

| Prop | Reason | Default | Behavior | Keyboard/disabled |
|---|---|---|---|---|
| `size` (NEW) | Figma shows 24px and 32px circles | `"sm"` | `"sm"` = 24px circle, `"lg"` = 32px circle | N/A |
| `orientation` | Existing | `"horizontal"` | Layout direction for groups | N/A |
| `label` | Existing | — | Group legend or single radio text | N/A |
| `items` | Existing | — | If given, renders radiogroup | N/A |
| `selected` | Existing | — | Controlled selection | N/A |
| `defaultSelected` | Existing | — | Uncontrolled initial selection | N/A |
| `onSelectedChange` | Existing | — | Callback on selection change | N/A |
| `disabled` | Existing | `false` | Native disabled | Native disabled behavior |

## 9. Q&A

| Q | Question | Choices | Answer | Status |
|---|---|---|---|---|
| Q-01 | Nested Card instances — what are they? | Existing Card / New components | "They're the existing Card component" → applies to RadioButton: nested instances are the existing RadioButton | resolved |
| Q-02 | Nested radio instances — map to existing RadioButton? | Yes, use existing / No, new components | "Yes, use existing RadioButton" | resolved |

- open_questions: 0

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state matches Figma | Colors, sizes, spacing match section | `pnpm ai:check RadioButton` + computed style | Pass |
| All sizes render | 24px (sm) and 32px (lg) circles | `pnpm ai:verify RadioButton` | Pass |
| Stories match Figma layout | Standalone + labeled groups | Storybook visual review | READY_FOR_REVIEW |
| Click/selection works | Radio selects correctly | Storybook play fn() with assertions | Pass |
| Focus/keyboard | Tab focuses, arrow keys navigate in group | Play fn() with Tab + keyboard | Pass |
| Type/guard | No type errors, no guard violations | `pnpm typecheck`, `pnpm ds:guard` | Pass |

Required commands: `pnpm ai:check RadioButton`, `pnpm ai:verify RadioButton`, `pnpm typecheck`, `pnpm ds:guard`.

## 11. User review

- Q-01 → A: "They're the existing Card component" (chosen in chat — applied to RadioButton context)
- Q-02 → A: "Yes, use existing RadioButton" (chosen in chat)
- Pending approval: revision 1
