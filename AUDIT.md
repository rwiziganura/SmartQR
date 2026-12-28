# AdSense readiness audit (28 December 2026)

**Result: not ready to apply.** This is an internal check, and passing it would not guarantee approval.

## Passed (tested in headless Chromium)
- 41 internally linked pages load; no broken links found; no sideways scroll at 390 px
- PNG downloads for all eight generator types decode to the expected content
- Decoder, quality checker, stress tester, batch ZIP, print PDF, project export/import work
- No third-party requests and no console errors during the tests, so no ads or trackers load
- WiFi password is not stored in saved projects
- Ads are off by default; the only ad slot is at the end of articles

## Failed
- Only 6 of the 20 requested articles are written
- No contact address (set VITE_CONTACT_EMAIL)
- No sitemap yet (set VITE_SITE_URL to the real domain and rebuild)
- No certified consent platform, so ads cannot load for anyone
- No Design Studio page with frames or eye colors
- No file upload (no storage service)
- No French or Spanish, no translation files

## Warnings
- Articles are AI drafts with no illustrations
- Page titles and descriptions are set by JavaScript; consider pre-rendering
- Privacy Policy and Terms are drafts
- "SmartQR" has trademark and domain conflicts

## Needs a person
- Read and fact-check every article; add your own examples and images
- Scan codes and printed signs on real Android and iPhone devices
- Test the camera scanner with a real camera
- Check SVG and PDF appearance, Safari and Firefox, keyboard and screen reader use
- Check the current Google policies, and get legal pages reviewed

## Before applying
Choose a name and domain, host the site, fix the failures above, add a certified consent platform,
then apply. Add ads.txt only with your real publisher ID.
