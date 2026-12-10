---
kind: component
component: Button
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/WM5rHgc1kl4nU6BdVgNhhm/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev
facts_complete: true
open_questions: 0
---

# Button implementation plan (Primary variant)

## 1. Request and rules

- Request: Update Button primary variant to use Airbnb's gradient fills and correct states
- Figma file/node: Airbnb UI Kit · 238:2153 (Primary Buttons) · Read 2026-11-19
- Target code: src/components/Button/*
- Scope: Only variant="primary"; keep other variants unchanged

## 2. Component role and interpretation

| Item | Confirmed facts | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Primary button with gradient fills | Use gradient tokens for bg, solid colors for disabled/loading | Confirmed |
| Clickable area | Full button area | Standard button behavior | Confirmed |
| Click action | onClick handler | Standard button click | Confirmed |
| Keyboard/focus | Focus state shows dark bg (#222222) with border (#D3D3D3), inner button keeps gradient | Focus ring replaced by design-specific focus style | Confirmed |
| Disabled behavior | #DDDDDD bg, muted text | Solid bg, not-allowed cursor | Confirmed |
| Loading state | #DDDDDD bg with animated ellipsis | Show loading dots, disable interaction | Confirmed |

## 3. Existing component and change scope

- Existing: src/components/Button/Button.tsx, Button.css, Button.stories.tsx, Button.figma.tsx
- Change: Update primary variant CSS to use gradients, add loading state, update focus style
- Files to change: Button.tsx (add loading prop), Button.css (gradient fills, focus/disabled/loading styles)

## 4. Nested parts

No nested Figma instances. Loading ellipsis is drawn inside this component from Figma SVG.

## 5. Figma states and sizes

| Figma node / combo | Read basis | Event or state | Applied area | Different from default | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2164 Default, Full Width | Facts file | Default | Gradient bg | gradient-primary-buttons-5 | No | CSS | Yes |
| 238:2166 Default, Small | Facts file | Default | Gradient bg | gradient-primary-buttons-6 | No | CSS | Yes |
| 238:2154 Hover, Full Width | Facts file | :hover | Gradient bg | gradient-primary-buttons-1 | No | CSS | Yes |
| 238:2156 Hover, Small | Facts file | :hover | Gradient bg | gradient-primary-buttons-2 | No | CSS | Yes |
| 238:2160 Pressed, Full Width | Facts file | :active | Gradient bg | gradient-primary-buttons-3 | No | CSS | Yes |
| 238:2162 Pressed, Small | Facts file | :active | Gradient bg | gradient-primary-buttons-4 | No | CSS | Yes |
| 238:2180 Focus, Full Width | Facts file | :focus-visible | Dark bg + border + inner gradient | #222222 bg, #D3D3D3 border | No | CSS | Yes |
| 238:2183 Focus, Small | Facts file | :focus-visible | Dark bg + border + inner gradient | #222222 bg, #D3D3D3 border | No | CSS | Yes |
| 238:2186 Disabled, Full Width | Facts file | :disabled | Solid bg | #DDDDDD | No | CSS | Yes |
| 238:2158 Disabled, Small | Facts file | :disabled | Solid bg | #DDDDDD | No | CSS | Yes |
| 238:2168 Loading, Full Width | Facts file | loading prop | Solid bg + ellipsis | #DDDDDD + dots | Yes | CSS + SVG | Yes |
| 238:2174 Loading, Small | Facts file | loading prop | Solid bg + ellipsis | #DDDDDD + dots | Yes | CSS + SVG | Yes |

## 6. Color/alpha/design token mapping

| Element / state | Figma original | Token | CSS value | Match | Notes |
|---|---|---|---|---|---|
| Default bg (Full Width) | Gradient | --gradient-primary-buttons-5 | background-image: var(--gradient-primary-buttons-5) | Yes | Radial gradient |
| Default bg (Small) | Gradient | --gradient-primary-buttons-6 | background-image: var(--gradient-primary-buttons-6) | Yes | Radial gradient |
| Hover bg (Full Width) | Gradient | --gradient-primary-buttons-1 | background-image: var(--gradient-primary-buttons-1) | Yes | Radial gradient |
| Hover bg (Small) | Gradient | --gradient-primary-buttons-2 | background-image: var(--gradient-primary-buttons-2) | Yes | Radial gradient |
| Pressed bg (Full Width) | Gradient | --gradient-primary-buttons-3 | background-image: var(--gradient-primary-buttons-3) | Yes | Linear + radial |
| Pressed bg (Small) | Gradient | --gradient-primary-buttons-4 | background-image: var(--gradient-primary-buttons-4) | Yes | Linear + radial |
| Focus bg | #222222 | --color-text | background: var(--color-text) | Yes | Dark overlay |
| Focus border | #D3D3D3 | --color-neutral-04 | border-color: var(--color-neutral-04) | Yes | Needs mapping |
| Disabled bg | #DDDDDD | --color-border | background: var(--color-border) | Yes | Solid gray |
| Text color | #FFFFFF | --color-on-primary | color: var(--color-on-primary) | Yes | White |

## 7. Icons and assets

Loading ellipsis SVG downloaded from Figma. Three circles with animation.

## 8. Public API

| Prop / event | Reason | Default | Action | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| variant | Button type | primary | Visual style | N/A | Confirmed |
| size | Button size | m | min-height + gradient selection | N/A | Confirmed |
| loading | Loading state | false | Show ellipsis, disable | Blocks click | Confirmed |
| disabled | Disabled state | false | Muted style | Blocks click | Confirmed |

## 9. Q&A

| ID | Open item | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | Focus border color #D3D3D3 → --color-neutral-04? | Yes / No | Yes (AI proposal, chosen in chat) | resolved |
| Q-02 | Loading ellipsis animation with 3 dots? | Yes / No | Yes (AI proposal, chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default gradient | Radial gradient visible | Storybook visual | Screenshot |
| Hover gradient | Different gradient on hover | Hover in Storybook | Visual |
| Focus state | Dark bg + border + inner gradient | Tab to button | Visual |
| Disabled state | Gray bg, no interaction | disabled prop | Visual |
| Loading state | Ellipsis animation | loading prop | Visual |
| pnpm ai:check Button | Pass | CLI | Output |
| pnpm typecheck | Pass | CLI | Output |

## 11. User review

- User decisions: Approved gradient fills, focus style, loading animation
- Approved revision: 1 (URL update)
- Current revision: 2 (gradient fills and states)
