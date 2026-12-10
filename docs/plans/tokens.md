---
kind: tokens
revision: 2
status: approved
source_url: https://www.figma.com/design/WM5rHgc1kl4nU6BdVgNhhm/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: eed42e790bb07808460dcd416f52ae9530e3f0950658959a78530f33aa5b17f2
content_hash: 6be34de20963900dd28e116cb03f7dcb7d2476535fb9a6ff57fe7694e9984918
open_questions: 0
---
# Color role assignments

Figma file/node: Airbnb UI Kit · 245:3518 (Colors) · Read 2026-11-19
Rationale: Mapping based on Airbnb's color palette structure and typical UI semantic roles.

<!-- token-mappings:start -->
| Role | Student primitive | Figma node | Raw value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | White is the default background |
| surface | neutral-01 | 245:3518 | #F7F7F7 | Light gray for raised surfaces |
| surface-raised | neutral-02 | 245:3518 | #EBEBEB | Slightly darker for elevated elements |
| border | neutral-03 | 245:3518 | #DDDDDD | Subtle borders |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | More visible borders |
| text | shade-02 | 245:3518 | #222222 | Primary text color |
| text-secondary | neutral-07 | 245:3518 | #717171 | Secondary/muted text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Disabled text |
| primary | primary-02 | 245:3518 | #FF385C | Airbnb's primary brand color |
| primary-hover | primary-01 | 245:3518 | #F6475F | Darker shade for hover state |
| primary-active | primary-01 | 245:3518 | #F6475F | Active/pressed state |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White text on primary backgrounds |
| danger | error-02 | 245:3518 | #C13515 | Error/destructive actions |
| success | discounts | 245:3518 | #008A05 | Green for success states |
| warning | accent-02 | 245:3518 | #D03660 | Warning/caution states |
| info | link | 245:3518 | #004CC4 | Informational elements |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 13.35:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.09:1 | warning |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.49:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 3.51:1 | warning |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 4.80:1 | pass |
| warning | surface | 4.48:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Student review

- Q: Color role assignments → A: Recommended mapping chosen in chat
- Student decision and reasoning will be recorded here after approval.
