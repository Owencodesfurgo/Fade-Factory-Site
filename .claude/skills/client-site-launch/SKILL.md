---
name: client-site-launch
description: Use when a client website is finished and needs to go live, or when turning a demo site into a real client's site: swapping in real info, SEO, hosting, domain and handoff.
---

# Client Site Launch

The user builds websites for local small businesses and is new to coding. Walk him through launch step by step in plain language. Do the technical work yourself; only ask for what only he or the client can provide.

## 1. Client info (collect first)
Business name, address, phone, email, hours, services and prices, booking link, socials, logo, real photos/videos, real Google reviews (word for word), the domain they want, and who pays for hosting and domain.

## 2. Replace every placeholder
Search the project for: placeholder, sample, example.com, 555, lorem, TODO, client name, fake names. List every hit and replace it or ask. Remove visible placeholder notes. Reviews only real and word for word. Images only from commercial-use sources or the client.

## 3. SEO for this client
Title under 60 characters and meta description under 155 with business type and city. LocalBusiness JSON-LD (or closer type) with real name, address, phone, hours, geo, price range, URL and social links. Canonical URL, Open Graph image, robots.txt and sitemap.xml on the real domain. One h1, ordered headings, alt text, optimized images. Remind the user the client's Google Business Profile matters most for local search and can be a paid add-on.

## 4. Security
Download animation libraries and fonts into the project instead of loading them from third-party CDNs. No keys or private info in code. rel="noopener" on new-tab links. Forms only through a reputable service with spam protection, plus a privacy policy. Analytics also need a privacy policy.

## 5. Final checks
Run polish-audit at 375px and 1440px. Check every link and button (call, directions, booking, socials), map, video on phones, speed, console errors, favicon and share preview.

## 6. Go live
Host on Netlify or Cloudflare Pages (free HTTPS); walk him through it click by click. Register the domain in the CLIENT's name or transfer it after payment. Point it at the host and confirm HTTPS on www and non-www. Submit the sitemap in Google Search Console under the client's account and add the link to their Google Business Profile.

## 7. Handoff
Write a one-page plain-language handoff for the client: live link, host, domain owner and renewal date, monthly costs, how to request changes, what maintenance includes. Remind the user to have a signed agreement before launch (see web-business-ops) and to log the payment for taxes.
