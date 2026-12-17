# Nethmi Shwetha

[Live portfolio](https://see.dhanuja.me/) · [GitHub Pages deployments](https://github.com/anemidox/see/actions)

This is a static portfolio. The home page introduces the student and highlights her work in a continuous scroll. Dedicated pages let readers jump straight to an article, project, report or gallery entry. The site uses local images, self-hosted fonts and browser APIs. No server application, package installation, database or third-party runtime is required.

## Run locally

From this directory, use Node.js 22 or newer and Python 3.

```sh
node build.mjs
node tests/check.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [the preview](http://127.0.0.1:8080/) and stop the server with Ctrl+C. If port 8080 is busy, change the port in both places. After editing, rerun the build and refresh the browser. The checked-in `dist/index.html` also opens directly for local reading. Browser sharing and PDF display depend on the browser, and LinkedIn requires an internet connection.

## Navigation

- The top navigation and the bottom bar on smaller screens link directly to the main pages. More opens additional destinations. Ctrl+K or Command+K opens site search. Escape closes the menu or dialog.
- `about.html` contains education, work experience, skills and languages. `training.html` lists four training records.
- `research.html#projects` has three practicals and a chromatography chart. Its embedded WebAssembly multiplier falls back to JavaScript. `research.html#interests` lists research interests.
- `reports.html#coursework` and `reports.html#energy` filter the report library. Desktop users with an inline PDF viewer can preview PDFs. Other browsers follow the regular file link.
- `writing.html` contains four short articles adapted from supplied posts. `writing.html#archive` is a searchable index of 22 PCR post titles with a link to the original LinkedIn activity.
- `gallery.html` includes filters and a viewer with swipe, arrow-key and button controls. A link such as `gallery.html#fern` opens a specific illustration.
- `explorer/index.html` uses simulated data from four fictional buildings. A link such as `explorer/index.html?building=school&month=2` selects a building and month. Readers can switch between a chart, a paginated table and questions, and export a CSV.
- The home page redirects earlier fragment links such as `#reports`, `#projects`, `#archive` and `#sample` to the corresponding pages when scripting is enabled.

## Edit the site

| Path | Contents |
| --- | --- |
| `src/views/layout.mjs` | Shared navigation, dialogs, metadata, old links and footer |
| `src/views/pages.mjs`, `src/views/*.html` | Page layout and home, profile, practical, interest and chart sections |
| `src/content/journal.mjs`, `src/content/series.json` | Articles, training, gallery and PCR titles |
| `src/styles/style.css`, `src/scripts/` | Shared responsive styles, interactions and report reading controls |
| `src/content/reports.mjs`, `src/reports/` | Coursework summaries, report templates and PDF copies |
| `src/explorer/` | Simulated readings, charts and the explorer interface |
| `src/media/` | Supplied profile photo, optimized portrait, decorative SVG and AI illustrations |
| `src/fonts/` | Latin WOFF2 files for [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [Newsreader](https://fonts.google.com/specimen/Newsreader) from Fontsource, with SIL Open Font Licenses |
| `src/cv.html`, `src/Nethmi-Shwetha.pdf` | CV source and downloadable copy |
| `dist/` | Generated site for GitHub Pages. Edit the source and rebuild to update it |

The portrait is the supplied photograph. The gallery and cover art are AI illustrations. The three coursework reports summarize student posts. They are separate from the four simulated annual reports. The explorer generates 365 daily records for each building with four values per day. The annual reports use the same data.

### Documents and checks

- To update the CV, print `src/cv.html` to A4 without browser headers or footers and replace `src/Nethmi-Shwetha.pdf`.
- For changes to the coursework summaries, run `node build.mjs --html-only`, print the corresponding report in `dist/reports/` to A4 without browser headers or footers and save the matching PDF in `src/reports/`.
- After changing the simulation or the annual report layout, run `node export-energy.mjs`. This optional authoring command uses local Chromium. The CHROMIUM environment variable can specify its executable.
- Run the normal build and checks again after changing documents. Tests cover local references, unique IDs, headings, the archive, the CV, report pages, PDF links, CSV totals, 1,460 daily records, chart values and 303 WebAssembly calculations.

## Publishing

The `main` branch stores the source and generated files. The repository uses the built-in GitHub Pages workflow with the root of `gh-pages` as its source. That branch contains the contents of `dist/`, including the custom domain in `CNAME` and the empty `.nojekyll` file.

Build and check the site, review changes, commit the edited source and `dist/` together and push `main`. Fetch and inspect the deployment branch before publishing. From a clean checkout of the reviewed commit, the following publishes the exact static tree while keeping deployment history.

```sh
set -e
git fetch origin gh-pages
git diff --stat origin/gh-pages HEAD:dist
test "$(git show origin/gh-pages:CNAME)" = "see.dhanuja.me"
test "$(git show HEAD:dist/CNAME)" = "see.dhanuja.me"
release=$(git commit-tree HEAD:dist -p origin/gh-pages -m "Publish portfolio")
git push origin "$release":refs/heads/gh-pages
```

Review the Pages run in Actions and check the live home, reports, gallery and journal after deployment.
