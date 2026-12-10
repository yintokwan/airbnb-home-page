---
kind: component
component: MapChips
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/v6Q01qS9Xj3TX5clVglDad/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=234-2569
facts_complete: true
open_questions: 0
---

# MapChips — Figma rebuild plan

## 1. Request

- Rebuild the MapChips component from Figma Chips section (node 234:2569, 44x29 base).
- The section shows two rows: "Chips" (5 instances) and "Map Chips" (6 instances).
- Figma file: v6Q01qS9Xj3TX5clVglDad, node 234:2569, cached read.

## 2. Role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma: "A chip represents a small piece of information or selected item" | Selectable filter/tag chip | Confirmed |
| Selection | Click to select, one at a time | Existing API: `selected` index, `onSelect` callback | Confirmed |
| Sizes | Various widths (44-68px), heights (29-46px) | Fluid width based on text content, no fixed size prop | Confirmed |

## 3. Existing component and change scope

- Existing: src/components/MapChips/MapChips.tsx + MapChips.css + MapChips.stories.tsx
- Current API: `chips: string[]`, `selected?: number`, `onSelect?: (index) => void`, `className?: string`
- Changes needed:
  1. CSS: Update to match Figma colors, shadow (Elevation 02), border-radius, spacing.
  2. Stories: Add Figma-matching showcase with both rows.
- No API changes needed.

## 4. Nested parts

All instances map to the existing MapChips component (confirmed by user in chat).

| Figma instance | Kit component and props | Status |
|---|---|---|
| Map Chips (238:3297-3302) | MapChips (self) | confirmed |
| Chips (238:3303-3307) | MapChips (self) | confirmed |

## 5. Colors and token mapping

| Element | Figma value | CSS token |
|---|---|---|
| Chip text | Shade 02 #222222 | var(--color-text) |
| Chip bg (unselected) | Shade 01 #FFFFFF | var(--color-bg) |
| Chip bg (hover) | Neutral 02 #EBEBEB | var(--color-neutral-02) |
| Chip bg (selected) | Primary 01 #F6475F | var(--color-primary-01) |
| Chip border | Neutral 03 #DDDDDD | var(--color-border) |
| Secondary text | Neutral 07 #717171 | var(--color-neutral-07) |
| Muted | Neutral 06 #B0B0B0 | var(--color-neutral-06) |

## 6. Other styles

- Elevation 02: DROP_SHADOW #00000030, offset (0, 1), radius 5, spread -363
  - CSS: 0px 1px 5px -363px rgba(0, 0, 0, 0.19) — very subtle, may use var(--shadow-sm)

## 7. Public API

No changes. Existing API is sufficient.

## 8. Q&A

| Q | Answer | Status |
|---|---|---|
| Nested parts | "Both map to existing MapChips" (chosen in chat) | resolved |

- open_questions: 0

## 9. Verification plan

| Check | Method |
|---|---|
| MapChips renders with Figma colors | pnpm ai:check MapChips |
| Stories show both rows | pnpm ai:verify MapChips |
| Type/guard pass | pnpm typecheck, pnpm ds:guard |
