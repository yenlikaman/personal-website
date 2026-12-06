# Yenglik Aman — personal website (TSIS #01, Software Engineering, KBTU)

A static, three-language (Kazakh / Russian / English), responsive personal website.
Built with an AI coding assistant (vibe coding) and documented from requirements to launch.

- **Live site:** TODO: (https://yenlikaman134.infinityfreeapp.com/)
- **Stack:** HTML5, CSS3 (no framework), vanilla JavaScript. No build step, no dependencies, no cookies, no trackers.
- **Hosting:** InfinityFree free subdomain, HTTPS.

## Structure

```
index.html            page structure (semantic sections, data-i18n keys)
404.html              trilingual error page
.htaccess             HTTPS redirect, UTF-8, security headers, 404
css/style.css         design tokens, layout, responsive + dark mode, reduced motion
js/i18n.js            ALL text content in kk / ru / en  ← edit content here
js/main.js            language switching, list rendering, mobile menu, scroll reveal, contact form
assets/favicon.svg    favicon (own work)
docs/diagrams/*.mmd   Mermaid sources: sitemap, use case, sequence, components
docs/evidence/        automated test results and screenshots
tests/run_tests.py    automated browser tests (Playwright)
AGENTS.md             instructions for AI coding agents
```

## Run locally

```bash
python3 -m http.server 8000      # then open http://localhost:8000/?lang=kk
```

## Test

```bash
pip install playwright && playwright install chromium   # once
python3 tests/run_tests.py                              # local
python3 tests/run_tests.py https://YOUR-SUBDOMAIN.infinityfreeapp.com/   # deployed site
```

Results are written to `docs/evidence/test_results.json`.

## Deploy (InfinityFree)

1. Create a free account and a free subdomain at infinityfree.com (do not buy anything).
2. Control panel → SSL/TLS → issue the free certificate for the subdomain; wait until it is active.
3. Open the File Manager (or FTP: FileZilla) → `htdocs/` → delete the default `index2.html`.
4. Upload only: `index.html`, `404.html`, `.htaccess`, `css/`, `js/`, `assets/`.
5. Open `https://YOUR-SUBDOMAIN/?lang=kk`, `?lang=ru`, `?lang=en` and check on a phone.

## Editing content

All text is in `js/i18n.js`. Every key must exist in all three languages (test T-05 fails otherwise).
Strings beginning with `TODO` are highlighted on the page and must be replaced before release:

```bash
grep -n "TODO" js/i18n.js
```

## License

Code: MIT (see `LICENSE`). Personal text content: © Yenglik Aman.
No third-party libraries, fonts, images or icons are used; system fonts only.
