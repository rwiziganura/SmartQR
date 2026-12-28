# SmartQR (working name)

Needs Node 20.19+ or 22.12+.

    npm install
    npm run dev       # development
    npm test          # generator validation checks
    npm run build     # production files in dist/

Browser test (needs Python Playwright): run `npm run preview -- --port 4173`, then see `e2e.py`.

Hosting: it is a single-page app, so set the host to serve index.html for unknown paths.

## Status
Built: eight generators, scanner, decoder, quality checker, stress tester, batch, templates, Print Studio,
saved projects, 6 articles, legal pages, ads switched off. See AUDIT.md for what is missing.

Copy `.env.example` to `.env` to set the site URL and contact email.
Test scripts: `npm test`, `e2e.py`, `e2e_tools.py` (both need the preview server on port 4173).
