# New Vibrant PU College — website v2

Static multi-page site (plain HTML, CSS and JavaScript, no build step).

## Pages
- `index.html` — home
- `achievements.html`, `academics.html`, `scholarship.html`, `campus-life.html`, `contact.html`

## Edit
- Scholarship exam dates, centres, fee: the `SCHOLARSHIP` block at the top of `assets/site.js`
- Styles: `assets/site.css`
- Hero video: replace `media/hero.mp4` (poster: `img/hero-poster.jpg`)

## Run locally
`npx serve -l 5500 .` then open http://localhost:5500

## Deploy
Vercel serves the folder as-is (`vercel.json` turns off the framework build).

Crafted by EditCo Media.
