---
kind: page
site: Airbnb
revision: 36
status: approved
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
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "b35939ca5d815b54ad4c1945cafc1fb2d3212d1fff3d48ac611a9ce6ac1e98c9"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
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
            {"id": "step1-radios", "component": "RadioButton", "props": {"orientation": "vertical"}, "states": ["default"]},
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
            {"id": "summary-rating", "component": "Text", "props": {}, "children": ["4.98 (487) · Guest favourite"], "states": ["default"]},
            {"id": "summary-cancellation", "component": "Text", "props": {}, "children": ["Free cancellation · Cancel before 21 January for a full refund."], "states": ["default"]},
            {"id": "summary-full-policy", "component": "Link", "props": {"href": "#"}, "children": ["Full policy"], "states": ["default"]},
            {"id": "summary-dates-label", "component": "Text", "props": {}, "children": ["Dates"], "states": ["default"]},
            {"id": "summary-dates", "component": "Text", "props": {}, "children": ["22–24 Jan 2027"], "states": ["default"]},
            {"id": "summary-dates-change", "component": "Button", "props": {"variant": "tertiary", "size": "s"}, "children": ["Change"], "states": ["default"]},
            {"id": "summary-guests-label", "component": "Text", "props": {}, "children": ["Guests"], "states": ["default"]},
            {"id": "summary-guests", "component": "Text", "props": {}, "children": ["1 adult"], "states": ["default"]},
            {"id": "summary-guests-change", "component": "Button", "props": {"variant": "tertiary", "size": "s"}, "children": ["Change"], "states": ["default"]},
            {"id": "summary-price-label", "component": "Text", "props": {}, "children": ["Price details"], "states": ["default"]},
            {"id": "summary-price", "component": "Text", "props": {}, "children": ["2 nights x £170.46"], "states": ["default"]},
            {"id": "summary-price-total", "component": "Text", "props": {}, "children": ["£340.91"], "states": ["default"]},
            {"id": "summary-total-label", "component": "Text", "props": {}, "children": ["Total"], "states": ["default"]},
            {"id": "summary-total", "component": "Text", "props": {}, "children": ["£340.91"], "states": ["default"]},
            {"id": "summary-currency", "component": "Link", "props": {"href": "#"}, "children": ["GBP"], "states": ["default"]},
            {"id": "summary-breakdown", "component": "Link", "props": {"href": "#"}, "children": ["Price breakdown"], "states": ["default"]}
          ]
        },
        {
          "id": "notice",
          "items": [
            {"id": "notice-card", "component": "Card", "props": {}, "children": ["Rare find! This place is usually booked"], "states": ["default"]}
          ]
        }
      ],
      "layout": {
        "root": {"display": "flex", "flex-direction": "column"},
        "title-row": {"display": "flex", "align-items": "center", "gap": "var(--spacing-600)"},
        "step1": {"padding": "var(--spacing-600) 0 0"},
        "step2": {"padding": "0"},
        "step3": {"padding": "0"},
        "summary": {"padding": "0"},
        "notice": {"padding": "0"}
      }
    }
  ]
}
```
