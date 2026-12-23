# Vlog Studio website

The marketing page for Vlog Studio. It is plain HTML, CSS and JavaScript with no build step.

1. Download the photographs and videos: `sh site/fetch_photos.sh`. The photographs come from Wikimedia Commons. The camping videos and their pictures come from the live site. All of them stay out of git.
2. Open `site/index.html` in a browser, or serve the folder with any static host.

The shop and download buttons stay disabled until their links are set in `LINKS` at the top of the last part of `site.js`.

The camping videos are real results. On Dec 22, 2026 the automatic flow of Vlog Studio made three vlogs from the same 30 free Mixkit clips, with the three requests that the page quotes. Nobody changed the cuts by hand. The first vlog took 397 seconds on the iMac, and that is the 6 min 37 s on the page. If you make the videos again, change these numbers and the music credits in the footer.

The demo in the page is the Studio built in HTML, not a screenshot, because real projects show family and friends' faces and names. It shows the camping project. The clip note, the chapters, the chat request and its three changes are real (the reply is shortened), but the YouTube title and the thumbnail texts are samples. `tokens.css` copies the colours and fonts of `app/shared/base.css`.

When you change `site.css` or `site.js`, change the `?v=` number of both links in `index.html`. Then browsers load the new files together.
