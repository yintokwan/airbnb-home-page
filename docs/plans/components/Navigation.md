---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/WM5rHgc1kl4nU6BdVgNhhm/Airbnb-UI-Kit--Community-?node-id=246:7393
facts_complete: true
open_questions: 0
---

# Navigation component plan

## 1. Request

Build Navigation component from Figma node 246:7393. Two variants: Main Navigation and Expanded Stays Navigation.

## 2. Component role

| Item | Facts | Interpretation | Confirmed |
|---|---|---|---|
| Role | Top navigation bar | Site-wide navigation | Yes |
| Variants | Main Navigation, Expanded Stays Navigation | type prop | Yes |
| Logo | 102×32px PNG | Links to home | Yes |

## 3. Files

- Create: src/components/Navigation/Navigation.tsx, Navigation.css, Navigation.stories.tsx, Navigation.figma.tsx, index.ts

## 4. States

| State | Applied area | CSS |
|---|---|---|
| Main Navigation | Default | White bg, border #DDD, 81px height |
| Expanded Stays Navigation | Default | White bg, border #D3D3D3, rounded 500px |

## 5. Token mapping

| Element | Figma | Token | CSS |
|---|---|---|---|
| Background | #FFFFFF | --color-bg | background |
| Border (Main) | #DDDDDD | --color-border | border-color |
| Border (Expanded) | #D3D3D3 | --color-neutral-04 | border-color |
| Text | #222222 | --color-text | color |
| Text muted | #717171 | --color-text-secondary | color |

## 6. API

| Prop | Default | Action |
|---|---|---|
| type | "Main Navigation" | Switches between variants |

## 7. Q&A

| ID | Question | Answer | Status |
|---|---|---|---|
| Q-01 | Logo image path? | /images/airbnb-logo.png | resolved |
