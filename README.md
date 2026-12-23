# Vlog Studio website

The marketing page for Vlog Studio. It is plain HTML, CSS and JavaScript with no build step.

1. Download the sample photographs: `sh site/fetch_photos.sh`. They come from Wikimedia Commons and stay out of git.
2. Open `site/index.html` in a browser, or serve the folder with any static host.

The shop and download buttons stay disabled until their links are set in `LINKS` at the top of the last part of `site.js`.

The demo in the page is the Studio built in HTML with a sample vlog, not a screenshot, because real projects show family and friends' faces and names. `tokens.css` copies the colours and fonts of `app/shared/base.css`.

When you change `site.css` or `site.js`, change the `?v=` number of both links in `index.html`. Then browsers load the new files together.
