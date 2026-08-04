# Klaxo Travel Tips

The editorial blog for [Klaxo GmbH](https://www.klaxo.eu/) — driving guides, day
trips and rental advice from Munich and across Bavaria.

Flat static HTML, one file per article at the repo root, deployed to GitHub Pages
by `.github/workflows/pages.yml`. Jekyll runs in that workflow, but only to render
Markdown posts written from `/admin`; the hand-built pages have no YAML front
matter, so Jekyll copies them through byte-for-byte.

---

## Head block convention

Every page carries an identical, delimited region in its `<head>`:

```html
<!-- ===== KLAXO SHARED HEAD BLOCK - keep every page in sync. ... ===== -->
...
<!-- ===== END KLAXO SHARED HEAD BLOCK ===== -->
```

**There are two copies of this block, and both must stay in sync:**

| Where | Applies to | How it is maintained |
|---|---|---|
| Literal, inside each `*.html` at the repo root | The 20 hand-built pages + `404.html` | Copy/paste, by hand |
| `_layouts/default.html` | `blog.html` and every Markdown post from `/admin` | Liquid, fills itself in |

### Why it is duplicated rather than factored out

The hand-built pages have no front matter, which is exactly what keeps Jekyll
from touching their markup. Giving them front matter so they could use an
`{% include %}` would put every one of them through the Liquid renderer — a large,
risky diff across 20 live, indexed pages, to save repetition in a file nobody
edits by hand. Introducing a bundler or a static-site generator to template the
head was explicitly out of scope. So the block is duplicated, and marked, so that
a drift is visible in a grep instead of hiding in a diff.

### Adding a new article

1. Copy the head block verbatim from any existing article.
2. Change only: `<title>`, `<meta name="description">`, `rel="canonical"`,
   `og:url`, `og:title`, `og:description`, `og:image`, `og:image:secure_url`,
   `og:image:alt`, `twitter:*`, and the `article:*` tags.
3. Generate a 1200×630 card at `/images/og/{slug}.jpg` (see below).
4. Add the page's canonical URL to `sitemap.xml` with a `lastmod`.
5. Add a matching JSON-LD `Article` node: `headline`, `image`, `datePublished`,
   `dateModified`, `author`, `publisher`, `mainEntityOfPage`.

Check the result before you consider it shipped:

```sh
curl -sA "facebookexternalhit/1.1" https://www.klaxo.eu/{slug} \
  | grep -E 'og:(title|image|url)|twitter:card'
```

The tags must be in that raw response. Anything `js/` injects at runtime does not
exist as far as a crawler is concerned — none of them execute JavaScript.

---

## Link previews: why the card looks the way it does

Chat apps choose between a **large hero card** and a **compact one-line row**.
A travel blog wants the hero. Two rules decide it:

1. **Image size drives the choice.** A large image (≥512px) yields the hero card;
   a small square icon (~96px) yields the compact row.
2. **On iMessage, the mere presence of `og:image:width` / `og:image:height`
   forces the hero card**, whatever values are declared. Declaring `192` still
   produced a hero. Getting the compact row needed *both* removing the tags *and*
   dropping to a 96×96 image.

So `og:image:width` and `og:image:height` are load-bearing here and are
deliberately kept. This is the opposite of what a compact utility link would
want, and it is intentional. There is a comment saying so above the tags.

### OG image rules

- `1200×630` (1.91:1), JPEG, at `/images/og/{slug}.jpg`.
- Keep it **under ~300KB** or WhatsApp silently declines to render it.
- **Never WebP-only.** Several crawlers still fail on it.
- Absolute `https://` URLs only. A relative `og:image` breaks every crawler.
- No usable hero? Fall back to `/images/og/default.jpg`.

The current cards are generated, not cropped from the article heroes — see
"Known gaps" below.

### Copy rules

- Titles ~60–70 characters, descriptions ~155–200.
- No newlines inside a `content` attribute; HTML-escape `&`, `<`, `"`.
- Derive both from the article's real content. Do not write new copy for the tag
  that does not appear on the page.

---

## Icons

| File | Size | Notes |
|---|---|---|
| `/favicon.ico` | 16 / 32 / 48 | Multi-resolution; 16 and 32 use a reduced mark |
| `/favicon.svg` | vector | Preferred by modern browsers |
| `/apple-touch-icon.png` | 180×180 | Opaque and square — iOS applies its own mask |
| `/icons/icon-192.png` | 192×192 | Manifest |
| `/icons/icon-512.png` | 512×512 | Manifest, and the JSON-LD publisher logo |
| `/site.webmanifest` | — | `theme_color` `#ff8c00`, `background_color` `#fff8f5` |

The full "Klaxo / Rent a car" wordmark is unreadable below ~100px, so it is not
used for icons. The icons use the **icon-only mark** — the geometric `K` beside
the orange speedometer sweep. At 16 and 32px even that is too busy, so those two
entries drop the `K` and keep the dial alone.

Browsers cache favicons hard. Verify in a **fresh browser profile**; an existing
profile will keep showing the old icon for a long while.

---

## Testing previews

Platforms cache previews per URL, aggressively. **Test with a URL that has never
been shared before** — adding `?x=1` is usually enough to get a clean fetch.

- Paste into iMessage (on a real device), WhatsApp, Slack, Telegram, Discord
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
- [X Card Validator](https://cards-dev.twitter.com/validator)

---

## Known gaps

Two things in this area are deliberately unfinished, and both are cheap to close.

**1. The OG cards are branded, not photographic.** Every article's hero lives on
`images.pexels.com`, which was unreachable from the environment these were built
in, so the cards were generated from the brand — dial motif, orange, the page's
own title and section — rather than cropped from the hero. They are correct,
self-hosted, and well under the size limit, but a photographic 1.91:1 crop of the
real hero will convert better. To replace one, drop a 1200×630 JPEG at
`/images/og/{slug}.jpg`; no markup changes are needed.

**2. Every absolute URL is built from `https://www.klaxo.eu`.** That is what the
canonicals, `_config.yml`'s `url`, `robots.txt` and `sitemap.xml` all say, so the
site is at least self-consistent. If the blog is actually served from
`blog.klaxo.eu`, then `og:url`, `og:image` and the sitemap all currently point at
the wrong host and previews will link away from the blog. Changing it is a
find-and-replace across `*.html`, `_config.yml`, `robots.txt` and `sitemap.xml`.
The icon links are root-relative and are unaffected either way.

Worth knowing: the canonicals are not uniformly shaped. Fifteen pages sit at
`/{slug}` and five sit under `/blog/{slug}`, and a few canonical slugs differ
from their filenames (`sustainable-mobility.html` →
`/blog/electric-hybrid-car-rental-munich-bavaria`). That predates this work and
was left alone deliberately — changing a canonical on an indexed page costs
ranking. `sitemap.xml` is generated from whatever each page declares, so it stays
correct either way.

---

## Caching

**GitHub Pages does not support custom response headers** — no `_headers` file,
no `.htaccess`. It serves everything with roughly `Cache-Control: max-age=600`.
The long cache lifetime the icons and OG images deserve has to be set at the edge:

- **Cloudflare** (if it fronts the domain): a Cache Rule matching
  `/images/og/*`, `/icons/*`, `/favicon.*`, `/apple-touch-icon.png` with Edge TTL
  and Browser TTL set to a year.
- Because these filenames are stable, treat them as immutable: if a card or an
  icon changes, either purge the edge cache or ship it under a new filename.
  Social platforms cache `og:image` by URL too, so a new filename is the only
  reliable way to force every consumer to re-fetch.
