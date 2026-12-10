---
kind: component
component: ColorPalette
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/C3M4DE4NxPBXnMZ9LkZGls/testing-Airbnb-UI-Kit--Community---Copy-?node-id=245-3518
facts_complete: true
open_questions: 0
---

# Color Foundation — Figma rebuild plan

## 1. Request

- Rebuild the Foundation/Color Storybook page to match the Figma Colors section (node 245:3518, 720x82 base swatch).
- The Figma shows color swatches organized by category: Shades, Neutrals, Primary, Error, Accents, Gradients.
- Each swatch: 156x64 color block + name label + hex value label below.
- Section labels (18pt Semibold) on the left, swatch groups on the right.
- Figma file: C3M4DE4NxPBXnMZ9LkZGls, node 245:3518, cached read.
- Token baseline: src/tokens/tokens.css (26 primitives, 16 semantic).
- pnpm ds:figma ran, no new colors added (all already imported).

## 2. Role and AI interpretation

| Item | Confirmed facts | AI interpretation | User decision |
|---|---|---|---|
| Purpose | Figma foundation page showing color palette | Storybook Foundation/Color story matching Figma layout | Confirmed |
| Layout | Categories stacked vertically: Shades (4), Neutrals (8), Primary (2), Error (2), Accents (4), Gradients (3) | Each category: section title left, swatch row right | Confirmed |
| Swatch size | 156x64 color block | Fixed-size rounded rectangle with color fill | Confirmed |
| Labels | Name + hex below each swatch, 12pt Regular | Two text lines: role name + hex value | Confirmed |
| Section titles | 18pt Semibold, left column | Category headers | Confirmed |

## 3. Existing stories and change scope

- Existing: src/docs/foundation/Color.stories.tsx (kit-generated Foundation page).
- Current stories: Primitive, Semantic, Component, Figma import.
- Changes needed: Add a new "Palette" story matching the Figma section layout with categorized swatches.
- Keep existing stories (they serve a different documentation purpose).
- File to change: src/components/ColorPalette/ColorPalette.stories.tsx (new file).

## 4. Nested parts

- No nested component instances. This is a Foundation documentation page.
- Confirmed absence of nested instances.

## 5. Figma states and sizes

| Figma node | Evidence | Size | Notes |
|---|---|---|---|
| 245:3518 Colors section | facts | 1290x1102 | Full section |
| Shades group | facts | 720x82 per swatch | 4 swatches |
| Neutrals group | facts | 722x196 | 8 swatches in 2 rows |
| Primary group | facts | - | 2 swatches |
| Error group | facts | - | 2 swatches |
| Accents group | facts | - | 4 swatches |
| Gradients | facts | - | 3 swatches (values not sent) |

## 6. Colors and token mapping

All colors already imported as primitives.

| Swatch | Figma value | CSS var |
|---|---|---|
| Shade 01 | #FFFFFF | --color-shade-01 |
| Shade 02 | #222222 | --color-shade-02 |
| Shade 02 - 5% | #222222 | --color-shade-02-5 |
| Shade 02 - 30% | #222222 | --color-shade-02-30 |
| Neutral 01 | #F7F7F7 | --color-neutral-01 |
| Neutral 02 | #EBEBEB | --color-neutral-02 |
| Neutral 03 | #DDDDDD | --color-neutral-03 |
| Neutral 04 | #D3D3D3 | --color-neutral-04 |
| Neutral 05 | #C2C2C2 | --color-neutral-05 |
| Neutral 06 | #B0B0B0 | --color-neutral-06 |
| Neutral 07 | #717171 | --color-neutral-07 |
| Neutral 08 | #5E5E5E | --color-neutral-08 |
| Primary 01 | #F6475F | --color-primary-01 |
| Primary 02 | #FF385C | --color-primary-02 |
| Error 01 | #FEF8F6 | --color-error-01 |
| Error 02 | #C13515 | --color-error-02 |
| Accent 01 | #F6D7DF | --color-accent-01 |
| Accent 02 | #D03660 | --color-accent-02 |
| Discount | #008A05 | --color-discounts |
| Link | #004CC4 | --color-link |

- Gradients: Figma did not send values. Show placeholder with note.

## 7. Icons and assets

- No SVGs or icons. Pure color swatches + text.

## 8. Public API

- Not a component. Storybook Foundation story, no public API.

## 9. Q&A

- open_questions: 0
- No questions needed. All data from Figma facts.

## 10. Verification plan

| Check | Expected | Method |
|---|---|---|
| Palette story renders | All swatches visible | Storybook review |
| Colors match Figma | Hex values correct | Computed style |
| Layout matches Figma | Categories stacked correctly | Visual comparison |
| typecheck + guard | No errors | pnpm typecheck, pnpm ds:guard |

## 11. User review

- Pending approval: revision 1
- Note: Typography foundation (245:3517) will be a separate plan.
