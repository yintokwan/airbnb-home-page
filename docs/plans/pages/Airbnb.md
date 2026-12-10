---
kind: page
site: Airbnb
revision: 29
status: review-required
source_ref: Figma nodes 389:2752 (Home), 812:1056 (Booking), 812:393 (Listing Detail)
facts_complete: true
open_questions: 0
---

# Website assembly plan — Airbnb (Figma rebuild)

## 1. Request

Rebuild all 3 pages from Figma designs with correct structure and content.

## 2. Pages

### Home (`/`) — 1440×3367px
- Navigation (80px height) — Airbnb logo + Login
- Hero (426px) — Background image, title "Start Your Trip with Airbnb", 5 service tabs, search bar
- Your reservations — 4 Callouts (reservation alerts)
- Stay in Seoul — Title, 4 chips (Hotels/Motel/Guesthouse/Resort), 12 stay cards (3 rows × 4)
- Inspiration — "Inspiration for future getaways", 8 tabs (Popular/Arts & culture/Beach/Mountains/Outdoors/Things to do/Travel tips & inspiration/Airbnb-friendly apartments), 17 place links in 6 columns, "Show more" button
- Footer — 3 link columns (Support/Hosting/Airbnb), copyright "© 2026 Airbnb, Inc.", language/currency selectors, social icons (Facebook/Twitter/Instagram)

### Listing Detail (`/listing`) — 1440×3601px
- Navigation
- Title row — Korean title, Share button, Save heart button
- Photos (567px) — 1 big + 4 small (2×2), "View all photos" button
- Summary — "Entire home in Gangneung-si", guest/bed/bath info
- Guest favourite box — Rating 4.98, 5 stars, 487 reviews
- Highlights — 5 rows with icons
- Translation notice — Grey box
- About this place — Description + "Show more"
- Where you'll sleep — 2 bedroom cards
- Reservation card (right sidebar) — Price, dates, guests, "Reserve" button, price breakdown
- Inspiration
- Footer

### Booking Confirmation (`/confirmation`) — 1440×2234px
- Navigation
- Confirmation message
- Booking summary
- Inspiration
- Footer

## 3. Page spec

```page-spec
{
  "title": "Airbnb UI Kit",
  "locale": "en",
  "catalog": {
    "Button": {
      "codeHash": "be8a728dcb9dd6db4e306ffcc35d295ab2251458def8d348557cc1f1610a43cb",
      "cssHash": "2d66ff9179079fad3f11a71b2281811091116b38a989e735672d75f458aef7d8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "Card": {
      "codeHash": "b6afb317afa6409944b9d912c0c8bd012619c0225ba66d04d2605593e1223676",
      "cssHash": "33037dca85da7e4d45013dd3e0fd72e96a3598e3aa3bfcb9608a7465c8e29e4b",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "MapChips": {
      "codeHash": "e9b47cc4d82ac8d272a8be6ebfe849e83d6402c0db2c04704092ff3f1a6d5c7d",
      "cssHash": "f93aaf10cebcc7a23321b8ee67de20e5561694b0fadcc2a0936394bbc294cf02",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "Navigation": {
      "codeHash": "f526e5d18517dbeddcf3f924a3af68ad2946dc82d9c68431d2a3292e5f8fa2e3",
      "cssHash": "b2a5ffbc19c382cb2a79f69817c7f00885b9fe5861e148058b253ccdc383c16a",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "Figma node 389:2752",
      "responsive": "Desktop 1440px only",
      "sections": [
        {
          "id": "header",
          "items": [{"id": "nav", "component": "Navigation", "props": {"type": "Main Navigation"}, "states": ["default"]}]
        },
        {
          "id": "hero",
          "items": [
            {"id": "hero-card", "component": "Card", "props": {}, "children": ["Start Your Trip with Airbnb"], "states": ["default"]}
          ]
        },
        {
          "id": "stays",
          "items": [
            {"id": "chips", "component": "MapChips", "props": {"chips": ["Hotels", "Motel", "Guesthouse", "Resort"], "selected": 0}, "states": ["default"]},
            {"id": "card1", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card2", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card3", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card4", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card5", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card6", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card7", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card8", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card9", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card10", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card11", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]},
            {"id": "card12", "component": "Card", "props": {}, "children": ["Groveland, California · Yosemite National Park · Oct 23-28 · $289 night · 4.91"], "states": ["default"]}
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {"id": "inspiration-card", "component": "Card", "props": {}, "children": ["Inspiration for future getaways"], "states": ["default"]}
          ]
        },
        {
          "id": "footer",
          "items": [
            {"id": "footer-card", "component": "Card", "props": {}, "children": ["Support · Hosting · Airbnb · © 2026 Airbnb, Inc."], "states": ["default"]}
          ]
        },
        {
          "id": "actions",
          "items": [{"id": "show-more", "component": "Button", "props": {"variant": "outline"}, "children": ["Show more"], "states": ["default"]}]
        }
      ],
      "layout": {
        "root": {"display": "flex", "flex-direction": "column"},
        "hero": {"padding": "var(--spacing-1200) var(--spacing-800)"},
        "stays": {"display": "grid", "grid-template-columns": "repeat(4, 1fr)", "gap": "var(--spacing-600)", "padding": "var(--spacing-800)"},
        "inspiration": {"padding": "var(--spacing-1200) var(--spacing-800)"},
        "footer": {"padding": "var(--spacing-1200) var(--spacing-800)"},
        "actions": {"display": "flex", "justify-content": "center", "padding": "var(--spacing-800)"}
      }
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "title": "Listing Detail",
      "evidence": "Figma node 812:393",
      "responsive": "Desktop 1440px only",
      "sections": [
        {
          "id": "header",
          "items": [{"id": "nav", "component": "Navigation", "props": {"type": "Main Navigation"}, "states": ["default"]}]
        },
        {
          "id": "content",
          "items": [
            {"id": "card", "component": "Card", "props": {}, "children": ["Listing details"], "states": ["default"]}
          ]
        },
        {
          "id": "actions",
          "items": [{"id": "reserve", "component": "Button", "props": {"variant": "primary"}, "children": ["Reserve"], "states": ["default"]}]
        }
      ]
    },
    {
      "name": "BookingConfirmation",
      "path": "/confirmation",
      "title": "Booking Confirmation",
      "evidence": "Figma node 812:1056",
      "responsive": "Desktop 1440px only",
      "sections": [
        {
          "id": "header",
          "items": [{"id": "nav", "component": "Navigation", "props": {"type": "Main Navigation"}, "states": ["default"]}]
        },
        {
          "id": "content",
          "items": [
            {"id": "card", "component": "Card", "props": {}, "children": ["Booking confirmed"], "states": ["default"]}
          ]
        }
      ]
    }
  ]
}
```
