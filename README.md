# Fade Factory website

One-page site for Fade Factory, a barbershop in Richmond, VA. Plain HTML, CSS and JavaScript. Animations use GSAP, ScrollTrigger and Lenis from a CDN.

| File | What it is |
|---|---|
| `index.html` | All page content |
| `styles.css` | Layout, colors, fonts |
| `main.js` | Preloader, animations, hours board, clock, menu, sticky Book bar |
| `media/` | Hero videos, poster frames and `img/` photos |
| `DESIGN.md` | Design rules |
| `classic/` | The earlier brown and caramel version, kept for comparison |

Sections: preloader, hero, scrolling strip, services and prices, barbers, gallery, reviews, hours (split-flap board), location with Google Map, book, footer, sticky Book bar on phones.

## Replace before going live
Search `index.html` for `CHANGE:`.
- Booking link `https://example.com/book` (appears several times)
- Address `1700 W Broad St`, phone `(804) 555-0123`, email
- Barber names, details and photos (`media/img/barber-1.webp` to `barber-3.webp`), marked "Sample profile"
- Reviews: three placeholders, marked "Placeholder". Paste real Google reviews.
- Gallery photos (`media/img/g-*.webp`) are stock. Swap in photos of your own cuts at similar sizes.
- Hours: `HOURS` in `main.js`, the hidden list under the board, the footer, and `openingHoursSpecification` in `index.html`
- Domain `fadefactoryrva.com`, and Instagram and TikTok links

## Media credits
All free to use, no credit required.
- Video (Mixkit): hero clips 43232 and 40128. Stills from Mixkit clips 43236, 43222 and 361.
- Photos (Pexels): 2040189, 7697226, 1453005, 4625632, 1319461, 1805600, 7697393, 1570806.
