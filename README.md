# Caribou Tuning website

The site at **https://cariboutuning.com**: a Nissan VQ tuning, consulting and apparel brand
out of San Antonio, TX.

It's a static site. There is no server, no database and no user accounts. Every page is
pre-built to plain HTML at deploy time and served by GitHub Pages.

## Stack

- **React 18 + React Router 7**, built with **Vite 7**.
- **Pre-rendering:** `vite build --ssr` renders every route to HTML so search engines and link
  previews see real content without running JavaScript. React then takes over in the browser.
- **Hosting:** GitHub Pages, deployed by GitHub Actions on every push to `main`.
- **Forms:** two small email relays hosted on Floot (see [Forms](#forms-floot-relays)).

## Run it locally

Needs Node 20 or newer (CI uses 22).

```bash
npm ci            # install exact versions from package-lock.json
npm run dev       # dev server at http://localhost:5173
npm run build     # full production build into dist/
npm run preview   # serve dist/ to check the production build
```

`npm run build` is the check: if it finishes, every page rendered. There is no separate test
suite yet.

## Where things live

| What you want to change | Where |
|---|---|
| Name, email, socials, Discord, YouTube, form endpoints, products, builds, consulting offers | `src/config.js` (one file holds all site content that isn't an article) |
| Journal articles | `content/articles/*.md` |
| Pages | `src/pages/` (one file per section; `Other.jsx` holds the small ones) |
| Shared pieces (header, footer, cart, forms, QR card) | `src/components/` |
| Styles | `src/styles.css` (colours are CSS variables at the top) |
| Page titles, descriptions, structured data for Google | `src/seo.js` |
| Routes | `src/App.jsx` |
| Photos | `public/photos/` (after adding one, run `python3 scripts/photos.py` to make its WebP sizes) |
| Share preview images (1200×630) | `public/og/`, made by `node scripts/og-cards.mjs` |

### Build scripts (`scripts/`)

- `postbuild.mjs`: runs after the Vite builds. Writes one HTML file per route, plus
  `sitemap.xml`, `feed.xml`, `robots.txt`, `404.html`, `CNAME`, the `/discord/` redirect and
  `contact.vcf` (the "Save contact" card the QR code offers).
- `fetch-videos.mjs` (`npm run videos`): pulls the latest uploads from the YouTube channel's
  public RSS feed into `public/videos.json`. CI runs it before each build; if YouTube is down,
  the committed file is used.
- `og-cards.mjs`: regenerates the share images. Run by hand when the domain or a title changes.
- `indexnow.mjs`: pings Bing and other IndexNow search engines after a deploy. The key file is
  `public/c31cba0d194890a2e725e2bf02fc1de9.txt` and must stay published.

## Writing an article

Create `content/articles/<slug>.md`:

```markdown
---
title: "Title"
description: One sentence for Google and link previews.
date: 2026-12-08
category: Tuning
draft: true
image: /photos/some-photo.jpg
imagePos: 50% 50%
imageAlt: What the photo shows
---
Body in Markdown. End with a "## Sources" section listing where every fact came from.
```

`draft: true` builds the page but hides it from the Journal list and the sitemap, and tells search engines not to index it.
Flip it to `false` to publish. To see drafts in the lists while writing, run `VITE_DRAFTS=1 npm run dev` (never on the live site). The Markdown renderer lives in `src/journal.js`; links are
limited to `http(s):`, `mailto:`, `/` and `#`.

## Deploying

Push to `main`. `.github/workflows/deploy.yml` installs, fetches videos, builds and publishes
`dist/` to Pages, then notifies IndexNow. It also runs every 6 hours to refresh the Garage Log
videos.

GitHub turns off scheduled workflows after 60 days with no commits. If the video list stops
updating, re-enable the workflow in the Actions tab or push any commit.

### Domain and DNS

The domain is registered at Porkbun. The DNS records that matter:

- 4 × `A` on the bare domain → GitHub Pages (`185.199.108.153` to `185.199.111.153`)
- `CNAME www` → `cariboutuning.github.io`
- `MX` → Porkbun email forwarding (see below)
- `TXT google-site-verification=…`: keeps Google Search Console verified. **Don't delete it.**
- `TXT v=spf1 …`: lists who may send mail for the domain.

The custom domain itself is set in the repo's **Settings → Pages**. `postbuild.mjs` writes
`dist/CNAME` from `site.url` so the setting survives each deploy.

## Forms (Floot relays)

The email signup and the consulting form POST to two endpoints on a Floot project
(`cariboutuning.floot.app`):

- `/_api/join`: email list signup
- `/_api/consult`: consultation request

Each validates the input, drops bots that fill the hidden `company` field, and emails the
details to the Caribou inbox. Nothing is stored. The body is `{"json": {...}}` sent as
`text/plain`, which avoids a CORS preflight.

The rest of that Floot project is the old version of the site. Its only remaining job is
redirecting old links to cariboutuning.com.

Known limits: Floot's free plan sends about 10 emails a day, and there is no rate limiting
beyond the hidden field. Spam can't cost money, but a flood could block real messages for a day.

## Email

`matt@cariboutuning.com` is a Porkbun forward to the Caribou Gmail inbox. Gmail sends as that
address through "Send mail as". No mail server is involved.

## House rules for content

- **Never invent facts, numbers, customers, partners or results.** If it isn't known, the site
  doesn't say it. Articles cite their sources.
- **Nothing "adds horsepower" on its own.** Parts change airflow, pressure, temperature or fuel,
  and power follows from that. Write that way.
- The crew is described, not named.
- No tracking scripts or analytics. The only outside services the pages load are Google Fonts,
  YouTube embeds and thumbnails, and the Floot form relays.
