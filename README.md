# Fade Factory — Website

One-page site for Fade Factory barbershop, Richmond VA. Plain HTML, CSS and JavaScript, so no build step is needed.

| File | What it is |
|---|---|
| `index.html` | All the page content (text, prices, hours, address) |
| `styles.css` | Colors, fonts, layout, animations |
| `script.js` | Scroll animations, mobile menu, live "Open now" badge |
| `favicon.svg` | Browser-tab icon |
| `og-image.png` | Preview image when the link is shared |
| `robots.txt`, `sitemap.xml` | Help Google find the site |

## To preview
Double-click `index.html` to open it in your browser.

## Before going live, replace the placeholders
Search `index.html` for **CHANGE:** comments, then update:
- **Address**: `1700 W Broad St` (appears several times, including in the map link)
- **Phone**: `(804) 555-0123` / `+18045550123`
- **Booking link**: `https://booksy.com/` (use your Booksy/Square/Fresha link)
- **Reviews**: the 6 sample reviews are placeholders. Use real ones from Google.
- **Stats**: 4.9 rating, 12,000+ cuts, 6 barbers, "Est. 2019"
- **Prices & hours**: in the Services and Hours sections. If you change hours, also update `HOURS` at the "Open now" part of `script.js` and `openingHoursSpecification` near the top of `index.html`.
- **Domain**: `fadefactoryrva.com` in `index.html`, `robots.txt` and `sitemap.xml`
- **Socials**: Instagram/TikTok/Facebook links in the footer

Accent color: change `--accent` at the top of `styles.css`.

## Put it online (free)
**Netlify Drop**: go to https://app.netlify.com/drop and drag this whole folder onto the page. Then connect your domain in Netlify settings.

After it's live, add the site to Google Search Console and set up a **Google Business Profile** with the same name, address and phone. This matters most for local search.
