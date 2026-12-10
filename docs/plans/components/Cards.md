---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/v6Q01qS9Xj3TX5clVglDad/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=232-1780
facts_complete: true
open_questions: 0
---

# Card — Figma rebuild plan

## 1. Request

- Rebuild the Card component from Figma Cards section (node 232:1780, 319x268 base).
- The section showcases 6 card variants at different sizes (303x387 to 477x509).
- Figma file: v6Q01qS9Xj3TX5clVglDad, node 232:1780, cached read.
- Token baseline: src/tokens/tokens.css.

## 2. Role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma: "A card displays information and actions on a single topic" | Surface container for grouped content | Confirmed |
| Clickable area | Entire card surface | Card is a container, not a button | Confirmed |
| Sizes | 6 variants: 303x387, 319x268, 324x429, 327x289, 373x532, 477x509 | Cards are fluid-width, natural height — no fixed size prop needed | Confirmed |

## 3. Existing component and change scope

- Existing: src/components/Card/Card.tsx + Card.css + Card.stories.tsx (starter spec).
- Current API: `children`, `className`, standard HTML div attributes.
- Changes needed:
  1. CSS: Update to match Figma colors, shadow (Elevation 03), border-radius, spacing.
  2. Stories: Add Figma-matching showcase with multiple card sizes.
- Files to change: Card.css, Card.stories.tsx.
- No API changes needed — the existing props are sufficient.

## 4. Nested parts

All 6 nested Card instances map to the existing Card component (confirmed by user in earlier chat).

| Figma instance | Original component / set | Kit component and props | Status |
|---|---|---|---|
| Card (238:2546-2551) | Card | Card (self) | confirmed |

No other nested kit parts.

## 5. Figma states and sizes

| Figma node | Size | Notes |
|---|---|---|
| 238:2550 | 303x387 | Small tall card |
| 238:2546 | 319x268 | Base size card |
| 238:2549 | 324x429 | Medium tall card |
| 238:2551 | 327x289 | Medium card |
| 238:2547 | 373x532 | Large tall card |
| 238:2548 | 477x509 | Wide card |

Cards are fluid — they take the width their parent gives them. No size prop needed.

## 6. Colors and token mapping

| Element | Figma value | CSS token |
|---|---|---|
| Card background | Shade 01 #FFFFFF | var(--color-bg) |
| Card text | Shade 02 #222222 | var(--color-text) |
| Secondary text | Neutral 07 #717171 | var(--color-neutral-07) |
| Card border | Neutral 03 #DDDDDD | var(--color-border) |
| Price/discount text | Discounts #008A05 | var(--color-success) |
| Accent (heart/rating) | Primary 02 #FF385C | var(--color-primary) |
| Muted text | Neutral 06 #B0B0B0 | var(--color-neutral-06) |
| Hover text | Neutral 08 #5E5E5E | var(--color-neutral-08) |

## 7. Icons and assets

- No SVGs found in the section. Cards may contain image areas (handled by children).

## 8. Other styles

- Elevation 03: DROP_SHADOW #0000001F, offset (0, 6), radius 16, spread 0
  - CSS: 0px 6px 16px 0px rgba(0, 0, 0, 0.12) — already available as var(--shadow-elevation-03) or can use var(--shadow-sm)

## 9. Public API

No changes. Existing API is sufficient:
- `children?: ReactNode`
- `className?: string`
- Standard HTML div attributes

## 10. Q&A

| Q | Answer | Status |
|---|---|---|
| Nested Card instances | "They're the existing Card component" (chosen in chat) | resolved |

- open_questions: 0

## 11. Verification plan

| Check | Method |
|---|---|
| Card renders with Figma colors | pnpm ai:check Card |
| Stories show multiple sizes | pnpm ai:verify Card |
| Type/guard pass | pnpm typecheck, pnpm ds:guard |
