# AGENTS.md

## Project overview

- Static rebuild of `kekomago.com`, the portfolio site for the magician Keko.
- Plain HTML, CSS and JavaScript. There is no build step or bundler.
- Public GitHub Pages repository. Deployment happens from `main`.
- Production URL: `https://kekomago.com/`, not the `barbuz.github.io` URL.
- Direct pushes to `main` are allowed when the user asks for them.

## Repository structure

- `index.html` — home page.
- `contact/index.html` — contact page.
- `style.css` — all site styles.
- `main.js` — navigation, video facades and contact form.
- `images/backgrounds/` — header, footer and section backgrounds.
- `images/favicons/` — favicon PNGs.
- `images/gallery/` — responsive gallery images.
- `images/logos/` — header and footer logos.
- `images/videos/` — local video poster images.
- `fonts/` — self-hosted WOFF2 fonts.
- `GUIDA.md` — non-technical Italian guide for the site owner, kekomago.
- `robots.txt`, `sitemap.xml` — search engine files.
- `AGENTS.md` — repository guidance for future agents.

## Local preview

- Serve the repository root from `/workspace/project/kekomago`:

```bash
python3 -m http.server 12000
python3 -m http.server 12001
```

- Bind to all interfaces. Do not use `--bind 127.0.0.1`; the public preview proxy returns Bad Gateway when the server only listens on localhost.
- Preview hosts:
  - `https://work-1-wfoirrlmpclzduyj.prod-runtime.all-hands.dev/`
  - `https://work-2-wfoirrlmpclzduyj.prod-runtime.all-hands.dev/`
- Add a `?v=...` query when checking changed assets, for example `?v=orig-src`.
- Verify that both the home page and `contact/` return HTTP 200 and render before reporting a preview.

## Image pipeline

- AVIF is the primary image format.
- WebP is the fallback for gallery, video and background images.
- Logos keep both WebP and PNG fallbacks. Favicons remain PNG.
- Content images use `<picture>` with `<source type="image/avif">` and an `<img>` WebP fallback.
- Responsive images use `srcset` and `sizes`; keep the existing width variants and `width`/`height` attributes.
- Background images use CSS `image-set()` with AVIF and WebP entries.
- Preserve existing dimensions, crops and layout. Do not upscale source images.
- Background variants are preloaded with matching `media` queries.

## Contact form

- The contact form posts to Web3Forms via `main.js`.
- Contact email: `kekomago@protonmail.com`.
- `barbuz` is the technical expert.
- `GUIDA.md` is the non-technical Italian guide for kekomago.

## Verification

- Run `node --check main.js`.
- Decode all AVIF files with Pillow to confirm they are valid.
- Check the home and contact pages in the preview.
- There is no automated test suite configured.

## Workflow preference

- After any change, deploy the site locally and provide a preview link.
- If the change is visual or content-only, offer to push it to `main`.
- If the change is technical, such as image formats or page-loading behaviour, offer to open a pull request instead.
- Only push, open a pull request or merge after the user confirms.
