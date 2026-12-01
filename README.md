# KVM Properties Services website

Static multi-page site (Tailwind CDN, no build step).

- Put `background.jpg` in `assets/images/` (hero background).
- Header, footer, mobile bar and privacy modal: `assets/js/components.js`
- Brand colours/fonts: `assets/js/tailwind-config.js`
- Shared styles: `assets/css/styles.css`
- Shared JS + Formspree endpoint: `assets/js/main.js`
- Page-specific JS: `assets/js/<page>.js`
- Add a page: copy an existing .html file, set `data-page`, add a nav link in `components.js`.

## Deploying on GitHub Pages
1. Push the contents of this folder to the repo root (so `index.html` is at the top level).
2. Repo Settings → Pages → Source: "Deploy from a branch" → `main` / `(root)`.
3. Custom domain: add it under Settings → Pages (this creates a `CNAME` file), then point DNS at GitHub.
4. `sitemap.xml` and `robots.txt` assume `https://kvmbusiness.com`; edit if the URL differs.

## Reviews
Set `GOOGLE_REVIEWS_URL` and `GOOGLE_REVIEW_COUNT` at the top of `assets/js/main.js`.
