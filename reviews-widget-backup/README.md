# Reviews Widget Backup

This folder stores the previous **custom-built reviews widget** so we can revert
if the JotForm hosted widget stops being free (or we otherwise want it back).

## Current state

The homepage (`index.html`) `#reviews` section now uses the **JotForm** website
widget:

```html
<div id="JFWebsiteWidget-019fad826dd070008159fedfc5550a042f21"></div>
<script src="https://www.jotform.com/website-widgets/embed/019fad826dd070008159fedfc5550a042f21"></script>
```

It lives in `index.html` between these markers:

```
<!-- ==================== REVIEWS WIDGET (JotForm) ==================== -->
...
<!-- ==================== END REVIEWS WIDGET (JotForm) ==================== -->
```

## How to revert to the custom widget

1. Open `index.html` and delete the whole `<section>` between the two
   `REVIEWS WIDGET (JotForm)` marker comments.
2. Paste the saved custom widget markup from `custom-widget.html` (in this
   folder) back into that spot. That file contains the original
   "REVIEWS + GALLERY" section verbatim (Tripadvisor rating badge + testimonial
   cards + gallery mosaic).
