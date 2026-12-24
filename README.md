# Vlog Studio website

The marketing page for Vlog Studio. It is plain HTML, CSS and JavaScript with no build step.

1. Download the photographs and videos: `sh site/fetch_photos.sh`. The photographs come from Wikimedia Commons. The camping videos and their pictures come from the live site. All of them stay out of git.
2. Open `site/index.html` in a browser, or serve the folder with any static host.

The shop and download buttons stay disabled until their links are set in `LINKS` at the top of the last part of `site.js`.

The camping videos are real results. On Dec 22, 2026 the automatic flow of Vlog Studio made three vlogs from the same 30 free Mixkit clips, with the three requests that the page quotes. Nobody changed the cuts by hand. The first vlog took 397 seconds on the iMac, and that is the 6 min 37 s on the page. If you make the videos again, change these numbers and the music credits in the footer.

The demo in the page is the Studio built in HTML, not a screenshot, because real projects show family and friends' faces and names. It shows the camping project. The clip note, the chapters, the chat request and its three changes are real (the reply is shortened), but the YouTube title and the thumbnail texts are samples. `tokens.css` copies the colours and fonts of `app/shared/base.css`.

The four videos in the feature rows were made on Dec 23, 2026. `row-watch.mp4` and `row-ask.mp4` are recordings of the real app with the camping clips. In the first, the part where Claude looks at the clips runs about 9 times faster, and in the second the wait for the answer is cut. `row-sound.mp4` is four parts of another vlog that the app made from the same clips. Its captions, pops and place tags are bigger than the app's normal sizes, so a phone can show them. The bar under it (`data-track` in `index.html`) has the times of its music and sound effects.

`row-photos.mp4` is seven parts of a third vlog. The app made it from the same 30 clips and 15 phone photos, and nobody changed the cut by hand. The photos are CC0 pictures from Wikimedia Commons (their links are in the footer), cut to the shape of phone photos, with the time of the trip in them. Three of them show the same tent, and the app took the best one. For the page, six of the parts are shorter, the captions are bigger, and there is no sound. The bar under the video names each part and has its length in seconds.

The three Shorts (`short-tent.mp4`, `short-coffee.mp4`, `short-peak.mp4`) come from the vlog of `row-sound.mp4`. Claude chose the moments and wrote the titles and captions, and the app rendered them with the look "Full screen" of the Publish page. The page shows them smaller and without sound.

When you change `site.css` or `site.js`, change the `?v=` number of both links in `index.html`. Then browsers load the new files together.
