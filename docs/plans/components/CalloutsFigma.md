---
kind: component
component: Callouts
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/v6Q01qS9Xj3TX5clVglDad/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=235-2642
facts_complete: true
open_questions: 0
---

# Callouts — Figma rebuild plan

## 1. Request

- Rebuild the Callouts component from Figma Callouts section (node 235:2642, 32x32 base).
- The section showcases callout instances with icons at different sizes (349x86, 361x165).
- Figma file: v6Q01qS9Xj3TX5clVglDad, node 235:2642, cached read.

## 2. Role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma: "A callout highlights or emphasizes specific information" | Alert/notification container with variant styling | Confirmed |
| Variants | Existing: success, error, warning, info | Keep existing variant API | Confirmed |
| Icons | 3 Callout Icons at 32x32 | Each variant has an icon (using kit Icon component) | Confirmed |

## 3. Existing component and change scope

- Existing: src/components/Callouts/Callouts.tsx + Callouts.css + Callouts.stories.tsx
- Current API: `variant?: "success" | "error" | "warning" | "info"`, `children?: ReactNode`
- Changes needed:
  1. CSS: Update to match Figma colors per variant, border-radius, spacing.
  2. Stories: Add Figma-matching showcase with all 4 variants.
- No API changes needed.

## 4. Nested parts

| Figma instance | Kit component and props | Status |
|---|---|---|
| Callout Icons (238:3067-3069) | none — Figma icons not in kit Icon set (only add/close/search available) | confirmed |
| Callouts (238:3070-3071) | Callouts (self) | confirmed |

## 5. Colors and token mapping

| Element | Figma value | CSS token |
|---|---|---|
| Text | Shade 02 #222222 | var(--color-text) |
| Secondary text | Neutral 07 #717171 | var(--color-neutral-07) |
| Info/Accent bg | Accent 01 #F6D7DF | var(--color-accent-01) |
| Error accent | Error 02 #C13515 | var(--color-error-02) |
| Background | Shade 01 #FFFFFF | var(--color-bg) |
| Border | Neutral 03 #DDDDDD | var(--color-border) |
| Accent text | Accent 02 #D03660 | var(--color-accent-02) |

## 6. Public API

No changes. Existing API is sufficient:
- `variant?: "success" | "error" | "warning" | "info"`
- `children?: ReactNode`

## 7. Q&A

| Q | Answer | Status |
|---|---|---|
| Nested parts | "Yes, use existing components" (chosen in chat) | resolved |

- open_questions: 0

## 8. Verification plan

| Check | Method |
|---|---|
| Callouts renders with Figma colors | pnpm ai:check Callouts |
| Stories show all variants | pnpm ai:verify Callouts |
| Type/guard pass | pnpm typecheck, pnpm ds:guard |
