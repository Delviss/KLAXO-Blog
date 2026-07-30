# Reviews Widget Backup

Stores the previous custom-built reviews widget so we can revert if the JotForm
hosted widget stops being free.

## Current state

The **JotForm reviews widget appears on every page** of the site (homepage,
article pages, the dedicated `reviews.html`, and Jekyll-rendered pages via
`_layouts/default.html`). The old custom Tripadvisor widget has been removed
completely — only the JotForm widget is shown live.

The widget markup, used on every page inside a `REVIEWS WIDGET (JotForm)`
marker block:

```html
<div id="JFWebsiteWidget-019fad826dd070008159fedfc5550a042f21"></div>
<script src="https://www.jotform.com/website-widgets/embed/019fad826dd070008159fedfc5550a042f21"></script>
```

## Backup contents

`custom-widget.html` holds the original hand-built "REVIEWS + GALLERY" section
verbatim (Tripadvisor 5.0 rating badge + genuine guest testimonials from Juan &
Maximilian + gallery mosaic). This is the widget that used to live on the
homepage before the JotForm migration.

`google-reviews.js` is the self-contained floating Google review badge (a
bottom-left card that opened a panel of real 5-star Google reviews). It was
removed from the live pages because it duplicated the JotForm widget.

## How to revert to the custom widget

If JotForm is no longer free:

1. In each page, delete the `<section>` between the `REVIEWS WIDGET (JotForm)`
   marker comments. Pages with the widget: `index.html`, `reviews.html`, every
   article page, and `_layouts/default.html` (covers `blog.html` + posts).
2. To bring back the original homepage widget, paste the markup from
   `custom-widget.html` into `index.html` where the JotForm section was.
3. To bring back the floating Google badge instead, move `google-reviews.js`
   into `js/` and add `<script src="js/google-reviews.js" defer></script>`
   before `</body>`. Its reviews, rating and links are configured in the
   `KLAXO_REVIEWS_CONFIG` block at the top of the file.
