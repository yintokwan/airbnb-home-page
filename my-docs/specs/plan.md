# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/v6Q01qS9Xj3TX5clVglDad/testing-Airbnb-UI-Kit--Community---Copy---Copy-?node-id=812-1056&m=dev
- Mood words: Clean, warm, modern

### Token intent

- Main action: Comes from Figma tokens (the kit brings them in)
- Text: Comes from Figma tokens (the kit brings them in)
- Notes from the documents: Colors and fonts come from Figma through the kit.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation | Header on every page | FR-001 |
| Button | Primary actions (Reserve, Next, Show more) | Story 3 |
| Card | Stay cards, summary card, step boxes | Story 1, Story 3 |
| Link | Navigation between pages, text links | FR-002 |
| IconButton | Globe, menu, back, share, save buttons | Story 1, Story 2 |
| RadioButton | Payment choices in Step 1 | Story 3 |
| MapChips | Stay type filter chips | Story 1 |
| Callouts | Reservation alerts on Home | Story 1 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Browse stays and inspiration | Story 1 |
| ListingDetail | /listing | Listing Detail | View listing details and reserve | Story 2 |
| Booking | /confirmation | Confirm and pay | Choose payment, review stay, confirm booking | Story 3 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Not building now — will be added later. | | |

#### ListingDetail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Not building now — will be added later. | | |

#### Booking (/confirmation)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation, Link, IconButton | Logo · "Become a Host" · globe icon · menu icon |
| Title row | IconButton, Text | Back arrow · "Confirm and pay" |
| Step 1 — Choose when to pay | Card, RadioButton, Button | "1. Choose when to pay" · "Pay £340.91 now" · "Pay £0 now · £340.91 charged on 13 Jan 2027. No extra fees." · "Pay in 3 payments with Klarna · 3 payments of £113.63 each (0% APR)." · "Next" |
| Step 2 — Add a payment method | Card | "2. Add a payment method" |
| Step 3 — Review your reservation | Card | "3. Review your reservation" |
| Summary card | Card, Link, Button | "STAY 2572" · "4.98 (487)" · "Guest favourite" · "Free cancellation" · "Cancel before 21 January for a full refund." · "Full policy" · "Dates" · "22–24 Jan 2027" · "Change" · "Guests" · "1 adult" · "Change" · "Price details" · "2 nights x £170.46 · £340.91" · "Total · £340.91" · "GBP" · "Price breakdown" |
| Notice box | Card | "Rare find! This place is usually booked" |
| Inspiration | Card, Link | Same as Home page |
| Footer | Link | Same as Home page |

### Data and actions

- All data is demo data. Nothing is really booked or paid.
- Step 1 radio choices: only one selected at a time. No choice selected when the page opens.
- Step 1 "Next" button: shows "Thanks! This is a demo. No payment was made."
- All other buttons and links: display only, no action.
