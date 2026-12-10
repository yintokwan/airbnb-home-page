---
kind: page
site: Booking
revision: 7
status: approved
source_ref: my-docs/specs/plan.md; Figma node 812:1056 (Booking 1440×2234); my-website/figma/Booking.png
facts_complete: true
open_questions: 0
---

# Website assembly plan — Booking Confirmation

## 1. Request

Build the Booking Confirmation page from the Figma design. This is a demo — nothing is really booked or paid.

## 2. Page

### Booking Confirmation (`/confirmation`) — 1440×2234px

Desktop only (1440px). One `h1`: "Confirm and pay".

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation | Airbnb logo (airbnb-logo.png) · "Become a Host" link · globe IconButton · menu IconButton with profile picture |
| Title row | IconButton, Text (h1) | Back arrow IconButton (44px circle) · "Confirm and pay" |
| Step 1 — Choose when to pay | Card, RadioButton (⚠ stale), Button | "1. Choose when to pay" · "Pay £340.91 now" · "Pay £0 now · £340.91 charged on 13 Jan 2027. No extra fees." · "Pay in 3 payments with Klarna · 3 payments of £113.63 each (0% APR)." · "Next" button |
| Step 2 — Add a payment method | Card | "2. Add a payment method" (closed box, border, no shadow) |
| Step 3 — Review your reservation | Card | "3. Review your reservation" (closed box, border, no shadow) |
| Summary card | Card, Text, Link, Button | "STAY 2572" · "4.98 (487)" · "Guest favourite" · "Free cancellation" · "Cancel before 21 January for a full refund." · "Full policy" link · "Dates" "22–24 Jan 2027" · "Change" button · "Guests" "1 adult" · "Change" button · "Price details" · "2 nights x £170.46 · £340.91" · "Total · £340.91" · "GBP" link · "Price breakdown" link |
| Notice box | Card, Text | Diamond icon · "Rare find! This place is usually booked" |
| Inspiration | (same as Home page — not building now) | — |
| Footer | (same as Home page — not building now) | — |

## 3. Behavior

- Step 1 radio choices: only one selected at a time. No choice selected when the page opens.
- Step 1 "Next" button: shows "Thanks! This is a demo. No payment was made."
- Header logo: goes to /
- Back button: goes to /listing
- All other buttons and links: display only, no action.
- Inspiration and Footer: not building now (will be added later with the Home page).

## 4. Layout

- Left and right page margin: 80px (Header), 215px (Title row and two columns), 48px (Inspiration/Footer)
- Two columns: left 540px (steps), right 390px, gap 80px
- Step boxes gap: 24px; Summary card to notice box gap: 24px
- Max content width: 1010px
- Corners: 24px (Step 1 box, summary card), 20px (Step 2, Step 3), 12px (notice box), 8px (buttons, stay picture)
- Back button: 44px circle, 24px left of title
- Step 1 box: soft shadow, no border. Step 2 and Step 3: thin border, no shadow.
- 270px space between two columns and Inspiration

## 5. Catalog

```page-spec
{
  "title": "Booking Confirmation",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "f526e5d18517dbeddcf3f924a3af68ad2946dc82d9c68431d2a3292e5f8fa2e3",
      "cssHash": "b2a5ffbc19c382cb2a79f69817c7f00885b9fe5861e148058b253ccdc383c16a",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "Card": {
      "codeHash": "b6afb317afa6409944b9d912c0c8bd012619c0225ba66d04d2605593e1223676",
      "cssHash": "33037dca85da7e4d45013dd3e0fd72e96a3598e3aa3bfcb9608a7465c8e29e4b",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "Button": {
      "codeHash": "be8a728dcb9dd6db4e306ffcc35d295ab2251458def8d348557cc1f1610a43cb",
      "cssHash": "2d66ff9179079fad3f11a71b2281811091116b38a989e735672d75f458aef7d8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "RadioButton": {
      "codeHash": "99347b27df319b2ab2cd3b834b67ab049c84ab3d9a5c6959782fefff210ef8c0",
      "cssHash": "5fdc8f938a65aa94d0fb66ccec85f6031df9c2bbb62188b52b84e663aab57f6c",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "Existing page from Airbnb.md — not rebuilt in this plan",
      "responsive": "Desktop 1440px only",
      "sections": [
        {
          "id": "placeholder",
          "items": [
            {"id": "placeholder-card", "component": "Card", "props": {}, "children": ["Home page — not rebuilt in this plan"], "states": ["default"]}
          ]
        }
      ],
      "media": []
    },
    {
      "name": "Booking",
      "path": "/confirmation",
      "title": "Booking Confirmation",
      "evidence": "Figma node 812:1056 (Booking 1440×2234); my-website/figma/Booking.png",
      "responsive": "Desktop 1440px only",
      "sections": [
        {
          "id": "header",
          "items": [
            {"id": "nav", "component": "Navigation", "props": {"type": "Main Navigation"}, "states": ["default"]}
          ]
        },
        {
          "id": "title-row",
          "items": [
            {"id": "back-btn", "component": "IconButton", "props": {"variant": "secondary", "size": "md", "label": "Go back"}, "states": ["default"]},
            {"id": "page-title", "component": "Text", "props": {"as": "h1", "variant": "title"}, "children": ["Confirm and pay"], "states": ["default"]}
          ]
        },
        {
          "id": "step1",
          "items": [
            {"id": "step1-card", "component": "Card", "props": {}, "children": ["1. Choose when to pay"], "states": ["default"]},
            {"id": "step1-radios", "component": "RadioButton", "props": {"orientation": "vertical", "items": [{"value": "pay-now", "label": "Pay £340.91 now"}, {"value": "pay-later", "label": "Pay £0 now · £340.91 charged on 13 Jan 2027. No extra fees."}, {"value": "klarna", "label": "Pay in 3 payments with Klarna · 3 payments of £113.63 each (0% APR)."}]}, "states": ["default"]},
            {"id": "step1-next", "component": "Button", "props": {"variant": "primary", "size": "m"}, "children": ["Next"], "states": ["default"]}
          ]
        },
        {
          "id": "step2",
          "items": [
            {"id": "step2-card", "component": "Card", "props": {}, "children": ["2. Add a payment method"], "states": ["default"]}
          ]
        },
        {
          "id": "step3",
          "items": [
            {"id": "step3-card", "component": "Card", "props": {}, "children": ["3. Review your reservation"], "states": ["default"]}
          ]
        },
        {
          "id": "summary",
          "items": [
            {"id": "summary-card", "component": "Card", "props": {}, "children": ["STAY 2572"], "states": ["default"]},
            {"id": "summary-rating", "component": "Text", "props": {}, "children": ["4.98 (487)"], "states": ["default"]},
            {"id": "summary-badge", "component": "Text", "props": {}, "children": ["Guest favourite"], "states": ["default"]},
            {"id": "summary-cancellation", "component": "Text", "props": {}, "children": ["Free cancellation"], "states": ["default"]},
            {"id": "summary-cancellation-detail", "component": "Text", "props": {}, "children": ["Cancel before 21 January for a full refund."], "states": ["default"]},
            {"id": "summary-full-policy", "component": "Link", "props": {}, "children": ["Full policy"], "states": ["default"]},
            {"id": "summary-dates-label", "component": "Text", "props": {}, "children": ["Dates"], "states": ["default"]},
            {"id": "summary-dates-value", "component": "Text", "props": {}, "children": ["22–24 Jan 2027"], "states": ["default"]},
            {"id": "summary-dates-change", "component": "Button", "props": {"variant": "tertiary", "size": "s"}, "children": ["Change"], "states": ["default"]},
            {"id": "summary-guests-label", "component": "Text", "props": {}, "children": ["Guests"], "states": ["default"]},
            {"id": "summary-guests-value", "component": "Text", "props": {}, "children": ["1 adult"], "states": ["default"]},
            {"id": "summary-guests-change", "component": "Button", "props": {"variant": "tertiary", "size": "s"}, "children": ["Change"], "states": ["default"]},
            {"id": "summary-price-label", "component": "Text", "props": {}, "children": ["Price details"], "states": ["default"]},
            {"id": "summary-price-line", "component": "Text", "props": {}, "children": ["2 nights x £170.46 · £340.91"], "states": ["default"]},
            {"id": "summary-total-label", "component": "Text", "props": {}, "children": ["Total"], "states": ["default"]},
            {"id": "summary-total-value", "component": "Text", "props": {}, "children": ["£340.91"], "states": ["default"]},
            {"id": "summary-currency", "component": "Link", "props": {}, "children": ["GBP"], "states": ["default"]},
            {"id": "summary-breakdown", "component": "Link", "props": {}, "children": ["Price breakdown"], "states": ["default"]}
          ]
        },
        {
          "id": "notice",
          "items": [
            {"id": "notice-card", "component": "Card", "props": {}, "children": ["Rare find! This place is usually booked"], "states": ["default"]}
          ]
        }
      ],
      "media": []
    }
  ]
}
```

## 6. Questions

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy | Figma node 812:1056, page-3-booking.md | All sections and copy read from Figma and documents | Confirmed |
| Parts and catalog | pnpm ds:catalog output | All parts available, RadioButton reviewed and approved | Student ran `pnpm ds:review RadioButton` |
| Routes and events | page-3-booking.md §4 | Back → /listing, logo → /, Next → demo message | Confirmed |
| Layout | Figma 1440×2234, page-3-booking.md §5 | Desktop 1440px, two columns 540+390, gap 80px | Confirmed |
| Inspiration and Footer | Not building now | Will be added when Home page is built | Student chose to skip for now |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | RadioButton is stale. Run `pnpm ds:review RadioButton` in a terminal, or leave it out for now and use plain HTML radios? | Run pnpm ds:review RadioButton | answered |
