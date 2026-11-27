# Fade Factory website

One-page site for Fade Factory, a barbershop in Richmond, VA. Plain HTML, CSS and JavaScript, so there is nothing to install or build.

| File | What it is |
|---|---|
| `index.html` | All the words: services, prices, hours, address, reviews |
| `styles.css` | Layout, fonts and sizes |
| `script.js` | Scroll animations, section colors, mobile menu, open/closed badge |
| `DESIGN.md` | The design rules (colors, fonts, spacing) |
| `favicon.svg`, `og-image.png` | Tab icon and link preview image |
| `robots.txt`, `sitemap.xml` | Help Google find the site |

## Preview
Double-click `index.html` to open it in a browser.

## Replace the sample content before going live
Search `index.html` for `CHANGE:` to find each spot.
- Address `1700 W Broad St` (also in the map and the Google link)
- Phone `(804) 555-0123` and `+18045550123`
- Booking link `https://booksy.com/`
- The four reviews are samples. Use real ones from Google.
- The numbers 4.9, 300+ reviews, 6 barbers and 2019
- Prices and hours. If hours change, also update `HOURS` in `script.js` and `openingHoursSpecification` near the top of `index.html`.
- Domain `fadefactoryrva.com` in `index.html`, `robots.txt` and `sitemap.xml`
- Instagram and Facebook links in the footer

Section colors are in `THEMES` at the top of `script.js`.

## Put it online for free
Go to https://app.netlify.com/drop and drag this folder onto the page. Then add your domain in Netlify's settings, add the site to Google Search Console, and set up a Google Business Profile with the same name, address and phone.
