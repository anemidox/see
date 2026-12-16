# Nethmi Shwetha

The portfolio runs without package installation, a framework or a third-party runtime. All media and fonts are local or system resources.

## Local preview

From the nethmi directory, run this command with Python 3.

    python3 -m http.server 8080 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:8080/ and stop with Ctrl+C. If port 8080 is busy, use another port in both places. For offline viewing open dist/index.html directly. LinkedIn links require internet.

## Editing

- Edit src/index.html, src/styles/style.css and src/scripts/app.js. The script embeds a WebAssembly integer multiplier for the chromatography chart with a JavaScript fallback.
- src/media/portrait.webp is the optimized 400 × 400 portrait. The original JPEG stays outside the hosted folder.
- Edit src/cv.html and print to A4 PDF without browser headers and footers. Save as src/Nethmi-Shwetha.pdf when the résumé changes.
- Preview edits before building by using --directory src in the server command.

## Build and check

Use Node.js 22 or newer. No npm install is needed.

    node build.mjs
    node tests/check.mjs

Refresh the browser. The build inlines CSS and JS, copies the portrait and PDF, and preserves the CV URL. Publish only dist. Never edit generated files there directly. The test checks local references, the PDF signature, initial file size and 303 chart calculations. The reported size excludes the on-demand PDF and HTTP headers.

## GitHub Pages

https://anemidox.github.io/see/

Push to main to build, test and deploy dist automatically. To redeploy manually, open Actions, select Deploy portfolio and choose Run workflow.
