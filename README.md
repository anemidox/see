# Nethmi Shwetha

The portfolio runs without package installation, a framework or a third-party runtime. All media and fonts are local or system resources.

## Local preview

From the nethmi directory, run this command with Python 3.

    python3 -m http.server 8080 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:8080/ and stop with Ctrl+C. If port 8080 is busy, use another port in both places. For offline viewing open dist/index.html directly. LinkedIn links require internet.

## Editing

- Edit src/index.html, src/styles/style.css and src/scripts/app.js. The script embeds a WebAssembly integer multiplier for the chromatography chart with a JavaScript fallback.
- src/media/portrait.webp is the optimized 400 × 400 portrait. The supplied JPEG is in src/media/nethmi-shwetha.jpg for link previews.
- Edit src/cv.html and print to A4 PDF without browser headers and footers. Save as src/Nethmi-Shwetha.pdf when the résumé changes.
- Use dist for preview after building so generated report links resolve.

## Build and check

Use Node.js 22 or newer. No npm install is needed.

    node build.mjs
    node tests/check.mjs

Refresh the browser. The build inlines CSS and JS, copies the portrait and PDF, and preserves the CV URL. Publish only dist. Never edit generated files there directly. The test checks local references, the PDF signature, initial file size and 303 chart calculations. The reported size excludes the on-demand PDF and HTTP headers.

## GitHub Pages

https://see.dhanuja.me/

GitHub runs its built-in Pages workflow when gh-pages changes. The main branch contains the editable source. The deployment branch includes a separately configured custom domain. Preserve its CNAME and review remote changes before publishing. Never force push over remote changes.

    node build.mjs
    node tests/check.mjs
    git add src dist
    git commit -m "Update portfolio"
    git push origin main

Check https://github.com/anemidox/see/actions for deployment progress.

## Reports and writing

Edit the practical summaries in src/content/reports.mjs and the shared report layout in src/reports/render.mjs. These summaries are based on undergraduate posts. The original university reports are not included. The searchable PCR title index lives in src/index.html. Filtering stays in the browser.

For a new or revised report, run `node build.mjs --html-only`, open its HTML in dist/reports, and print it on A4 without browser headers and footers to src/reports using the matching PDF name. Run the normal build and checks again. Report pages and PDFs load on demand.

## Sample explorer

The standalone src/explorer folder contains 365 days of simulated energy readings for each of four fictional buildings. Four metrics per building per day give 5,840 values. The table shows seven rows per page. Filters, questions and CSV export run locally. No real experimental records are represented. The preview shows the first week and is checked against the generated data by tests/check.mjs.


## Navigation

The site opens one section at a time. Direct links such as `#reports`, `#archive`, `#interests` and `#sample` work with browser history. The bottom bar is available on phones and tablets. Open More, use the search icon, or press Ctrl/Command + K to find any section, report or CV. Escape closes the menu. Without JavaScript the main portfolio displays all sections as a document.

## Annual reports and cover art

The energy explorer and annual report generator share src/explorer/data.js. The four fictional building profiles are demonstrations, separate from the three coursework summaries. The report illustrations and solar panel image are AI-generated. The profile photo was supplied for the portfolio.

Run `node export-energy.mjs` after changing the simulation or annual report layout. This optional authoring step uses a local Chromium executable (override with CHROMIUM). Follow with `node build.mjs` and `node tests/check.mjs`. Normal builds reuse the checked-in PDFs. No browser installation is required on the host.
