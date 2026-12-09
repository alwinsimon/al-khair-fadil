# Al Khair Mother & Baby Care: demo website

A static site with no build step. Deploy this folder as it is.

## Deploy on Vercel

**From a computer (Vercel CLI)**

```
npm i -g vercel
cd alkhair-site
vercel          # first run: create the project, keep the defaults
vercel --prod
```

**From GitHub (works from a phone browser too)**

1. Put this folder in a GitHub repository.
2. In Vercel: Add New, then Project, then import the repository.
3. Framework preset: **Other**. Leave the build command and output directory empty.
4. Deploy.

`vercel.json` turns on clean addresses, so `/packages` serves `packages.html`.

## Addresses

| Page | Address |
|---|---|
| Home | `/` |
| About | `/about` |
| Services | `/services` |
| Packages (QR code target) | `/packages` |
| Book a consultation | `/book` |

- Malayalam: add `?lang=ml`, for example `/packages?lang=ml`. The choice is remembered on that phone.
- Open a package directly: `/packages?d=7`, `?d=14`, `?d=28` or `?d=45`.

## Editing content

All text, in English and Malayalam, lives in `assets/js/content.js`.

| To change | Edit in content.js |
|---|---|
| WhatsApp number for every button | `contact.whatsapp` (country code + number, no +) |
| Phone shown on the site | `contact.phone`, `contact.phoneDisplay` |
| Addresses | `contact.centre`, `contact.office` |
| Packages, sessions, names | `packages` |
| Show prices | fill `packages[].tariff`, then set `settings.showPrices: true` |
| Therapies | `services` |
| Room types | `stays` |
| Questions and answers | `faq` |
| Buttons, labels, WhatsApp message wording | `ui.en` and `ui.ml` |

## Before it goes live

- [ ] Replace the sample content (packages, sessions, team, timings, 40 km home-care radius) with the client's real details.
- [ ] Remove the demo note in the footer (`ui.en.demoNote`, `ui.ml.demoNote`).
- [ ] Let search engines in: delete `robots.txt`, the `<meta name="robots">` line in each `.html` file, and the `X-Robots-Tag` header in `vercel.json`.
- [ ] Change `og:image` in each `.html` file to the full address (`https://your-domain/assets/img/og-cover.jpg`) so WhatsApp link previews always show the picture.
- [ ] Point the printed QR code at `https://your-domain/packages` on the client's own domain.
- [ ] Have a native speaker read the Malayalam text.

## Files

| Path | What it is |
|---|---|
| `index.html`, `about.html`, `services.html`, `packages.html`, `book.html`, `404.html` | Page files; `app.js` draws each page |
| `assets/js/content.js` | All content |
| `assets/js/app.js` | Page drawing, language switch, WhatsApp links, booking form |
| `assets/css/site.css` | Design |
| `assets/fonts/` | Fraunces, Figtree and Manjari, self-hosted (SIL Open Font License, files included) |
| `assets/img/`, `assets/media/` | Logo, centre visualisation, build clip (from the client's video), icons, share image |

The booking form stores nothing. It builds a WhatsApp message and opens WhatsApp with it.

Website concept by Northlight Software Solutions.
