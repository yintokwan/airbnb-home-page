# Spec: Airbnb UI Kit

## User stories

### Story 1 — Browse stays (Priority: P1)

As a guest, I want to browse available stays so that I can find a place to stay.

Why P1: Browsing stays is the main reason the site exists.

Acceptance scenarios:

1. Given the user opens the Home page, When the page loads, Then the user sees a hero section, stay listings, and inspiration for future trips.

### Story 2 — View listing details (Priority: P1)

As a guest, I want to view the details of a listing so that I can decide whether to book it.

Acceptance scenarios:

1. Given the user is on the Home page, When the user selects a listing, Then the Listing Detail page opens.

### Story 3 — Confirm a booking (Priority: P1)

As a guest, I want to confirm and pay for a booking so that I can reserve a stay.

Acceptance scenarios:

1. Given the user is on the Listing Detail page, When the user clicks Reserve, Then the Booking Confirmation page opens.

## Edge cases

- This is a demo — no error states or empty states needed for now.

## Functional requirements

- FR-001: The site MUST display three pages: Home, Listing Detail, and Booking Confirmation.
- FR-002: Users MUST be able to navigate between pages using links.

## Key entities

- Listing: name, location, price per night, rating, photo
- Booking: listing, dates, number of guests, total price

## Success criteria

- SC-001: All three pages open and show the right content from Figma.

## Clarifications

### Session 2026-12-10

- Q: What kind of user? → A: A guest / traveler (chosen in chat)
- Q: What should the user see on Home? → A: A hero section, stay listings, and inspiration for future trips (chosen in chat)
- Q: Edge cases? → A: Leave it out for now (chosen in chat)
- Q: Success criteria? → A: All three pages open and show the right content from Figma (chosen in chat)
- Q: Button/text colors? → A: Leave it to Figma tokens (chosen in chat)
- Q: Home page title? → A: Home (chosen in chat)
- Q: Listing Detail page title? → A: Listing Detail (chosen in chat)
- Q: Figma links? → A: Only building the Booking page for now; Home and Listing Detail will be added later (chosen in chat)
