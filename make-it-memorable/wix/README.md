# Make It Memorable: Wix Studio build guide

The design target is the multi-page prototype one folder up: `index.html` (Home), `events.html` (Event options and décor packages), `rentals.html`, `gallery.html` (Our work) and `quote.html`, sharing `assets/site.css`, `assets/site.js` and `assets/data.js`. This folder holds everything that goes into the Wix Studio site.

Real contact details (from her Facebook page): (473) 420-7357 for calls and WhatsApp, makeitmemorable2020@gmail.com, Hope, St. Andrew's, Grenada.

Site: **Makeitmemorable** (Wix Studio, blank canvas, free plan for now)
Editor: https://editor.wix.com/studio/edf0e378-5419-45fc-9a89-d4a59547dd08?metaSiteId=3960d1e4-aff1-4e84-a561-234455d2484a
Live URL: https://fmauricemd.wixstudio.com/makeitmemorable

## Already done on the site (via API)

- Wix CMS installed, with four collections:
  - **Rentals** (16 placeholder items): title, slug, category, description, image, colors, quantityAvailable, price, priceUnit, featured, sortOrder
  - **Services** "Event Options" (6 items): title, slug, tagline, description, includes, coverImage, startingFrom, sortOrder
  - **PastEvents** (4 placeholder events): title, slug, eventType, eventDate, venue, palette, story, coverImage, gallery, featured
  - **QuoteRequests** (empty; anyone can add, only admins can read)
- Images and prices are empty on purpose until Mum's photos and price list arrive.

## Design tokens (set in Site Styles)

| Token | Value |
| --- | --- |
| Black (header, hero, quote band, footer; the logo's ground) | `#0e0c0d` |
| Gold foil (buttons, frames, accents) | `#b48a45`, highlight `#e6cb8f`, foil gradient `#8a6326 → #f3dc9c → #b8893d → #f0d48d` |
| Blush (styler band, chips) | `#f6e1e5`, light `#fcf2f4` |
| Logo florals (illustration only) | pink `#f2a7b5`, lavender `#a98bc9`, dusty blue `#9fb0d8`, eucalyptus `#7f9088` |
| Page ground | `#fbf8f7` |
| Muted text | `#66595f` |
| Hairlines | `#eadde0` |

The hero arch is the logo's gold double hexagon. Use `logo.jpg` (in the folder above) in the header on the black bar.

Fonts (all free, Google Fonts, upload in Studio's font manager if not listed): **Bodoni Moda** for headings (400, tight -0.02em), **Familjen Grotesk** for body and buttons, **Pinyon Script** only inside the wordmark. The logo's script is a decorative calligraphy face; keep it in the logo image rather than setting text in a script.

Buttons are full pills (radius 999). Cards: radius 16-18, 1px hairline, no shadow. Section padding 96px desktop, 48px mobile.

## Pages

1. **Home**: hero (petals embed + arch photo/illustration + headline), Event options repeater, Style-a-table embed, featured rentals strip, featured past events, quote CTA.
2. **Rentals** (`/rentals`): category tags, search, repeater on the Rentals dataset.
3. **Our Work** (`/our-work`) + dynamic page **PastEvents (Item)** (`/our-work/{slug}`): cover, story, palette swatches, Pro Gallery bound to `gallery`.
4. **Quote** (`/quote`): the form, picked rentals and table look.
5. Optional dynamic page **Services (Item)** for each event type.

## Turn on code

Studio editor > Code (the `{ }` icon) > Start coding. Then create these files and paste the contents from `velo/`:

| File in Studio | From |
| --- | --- |
| Public > `basket.js` | `velo/public/basket.js` |
| Backend > `quotes.web.js` | `velo/backend/quotes.web.js` |
| Page code: masterPage.js | `velo/pages/masterPage.js` |
| Page code: Home | `velo/pages/Home.js` |
| Page code: Rentals | `velo/pages/Rentals.js` |
| Page code: Quote | `velo/pages/Quote.js` |

Every file lists the element IDs it expects at the top. Set those IDs in the Properties panel.

## Embeds (Add Elements > Embed & Social > Embed code)

- `embeds/petals.html`: stretch across the hero section and send it to the back so the text and arch sit on top. Transparent background, turns off for visitors who prefer reduced motion.
- `embeds/table-styler.html`: give the element the ID `#tableStyler`. It posts the chosen look to the page, and `Home.js` stores it with the visitor's quote.

## Getting quote requests to Mum

Dashboard > Automations > Create Automation > Start from scratch > trigger **Wix CMS > Item added** > collection **QuoteRequests** > action **Send an email** to her address, using the item's fields. New requests also appear in CMS > Quote Requests, where she can change `status` (New, Quoted, Booked).

## Motion to rebuild in Studio

- Hero: gold double hexagon draws itself, blooms pop in, petals and gold dust follow the cursor (petals embed), layers shift with the pointer. Use Studio's entrance animations for the hexagon and blooms, and the petals embed for the rest.
- Light pages: slow-drifting watercolour washes (pink, lavender, dusty blue) and floating gold hexagon outlines. Build them as blurred shapes with Studio's loop animations, or as one more full-page embed set behind the content.
- Scroll reveals on headings and cards, a gold progress line across the four steps, card tilt on hover, an occasions marquee, and a foil shimmer on gold buttons.
- Rentals: "Add to quote" pops the header count and slides in a quote drawer.

## Notes

- HTML-in-Canvas effects only work in Chromium browsers and only inside an embed, so nothing on this site depends on them.
- Before handover: connect her domain, upgrade the plan, add her as a collaborator, and transfer ownership after final payment (Maurice keeps admin access).
