# Reviews Widget Backup

Stores the custom-built reviews widget so we can revert if the JotForm hosted
widget stops being free.

## Current arrangement

- **Homepage (`index.html`)** — keeps the original **custom Tripadvisor reviews
  widget** (`#reviews` section: 5.0 Tripadvisor badge + genuine guest
  testimonials + gallery mosaic), plus a "Read all reviews" link to the reviews
  page. The Tripadvisor reviews are real and stay here.
- **Reviews page (`reviews.html`)** — a dedicated page, opened from the header
  "Reviews" nav link, that shows **all reviews via the JotForm widget**:

  ```html
  <div id="JFWebsiteWidget-019fad826dd070008159fedfc5550a042f21"></div>
  <script src="https://www.jotform.com/website-widgets/embed/019fad826dd070008159fedfc5550a042f21"></script>
  ```

  It lives in `reviews.html` between the `REVIEWS WIDGET (JotForm)` marker
  comments.

## Backup contents

`custom-widget.html` holds the original "REVIEWS + GALLERY" section verbatim
(Tripadvisor badge + testimonial cards + gallery mosaic), as it was before this
work. It currently still matches what's live on the homepage.

## How to revert (drop JotForm entirely)

If JotForm is no longer free and you want to remove it:

1. In `reviews.html`, delete the JotForm `<section>` between the
   `REVIEWS WIDGET (JotForm)` marker comments (or replace it with the markup in
   `custom-widget.html`).
2. Optionally point the header "Reviews" link back to `index.html#reviews` on
   every page and delete `reviews.html`.
