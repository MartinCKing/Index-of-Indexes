# Regulatory Roundup — GitHub Pages SQLite edition

This is the static, public website version of the existing Regulatory Roundup Index of Indexes. It uses the local SQL.js v1.17.0 engine (WebAssembly) to read `public.sqlite3` in each visitor's browser. No Python server, credentials, API, CSV or Excel file is required by the public site. The original search interface, wildcard inputs, dropdown suggestions, search URLs and links are retained. The main index displays 250 records per page. The separate index_range.html displays the entire filtered range in one continuous scrolling table, oldest first for a forward range or newest first for a reverse range.

## First deployment

1. Extract the complete ZIP. Upload **only the contents of GitHub-Pages**, including the `vendor` directory and `.nojekyll`, to the root of the existing Index-of-Indexes repository (not into an extra folder). Keep the paths intact.
2. Commit the files on the branch used by GitHub Pages (normally `main`). Existing CSV files no longer feed the search; they may remain in the repository until you decide to remove them.
3. Open https://martincking.github.io/Index-of-Indexes/ after GitHub Pages finishes deploying.

This package includes a snapshot of the previously migrated published records (12,593 entries, 421 agency mappings and 156 date mappings). If you have imported updates locally, generate a fresh snapshot using the admin export button before committing the initial deployment.

## Subsequent data updates

Open the included Local-Admin folder. If you have previously imported records in a separate local installation, retain your working indexes.sqlite3 backup and use it in Local-Admin instead of the starter copy. Do NOT overwrite your working indexes.sqlite3 file. Restart the local admin using Start.bat. Import your workbook as before, confirm it, then click Download public SQLite database. The downloaded file is `public.sqlite3` (rename it to this exact name if the browser appends a download suffix). Upload that single file to the same GitHub repository path, replacing the previous public.sqlite3, and commit. Refresh the website after Pages redeploys.

The public snapshot has only the entries, agency mappings, date mappings, and an export timestamp. Import history and the legacy source archive are excluded. The private/editable `indexes.sqlite3` master, Python admin files, authentication tokens and any future private entries should not be published. The public site is read-only in the sense that browser-side edits cannot write back to GitHub; visitors can download the snapshot, so include only records intended to be public. The export button does not automatically commit or publish anything.

## Preselected search links

Blank fields mean no restriction. The main page accepts date, agency, category, and title (or search) query parameters. Examples:

- All records: https://martincking.github.io/Index-of-Indexes/?date=&agency=&category=&title=
- Entire year: https://martincking.github.io/Index-of-Indexes/?date=*2025&agency=&category=&title=
- Agency and category: https://martincking.github.io/Index-of-Indexes/?date=*2025&agency=European%20Commission&category=Guidance&title=
- Full date: https://martincking.github.io/Index-of-Indexes/?date=23.%20December%202026&agency=&category=&title=
- Title keyword: https://martincking.github.io/Index-of-Indexes/?date=&agency=&category=&title=*medical%20device*
- Separate scrolling range: https://martincking.github.io/Index-of-Indexes/index_range.html?start=2025-01-01&end=2025-12-31

Use percent-encoding for spaces and special characters in query values (e.g. %26 for an ampersand). Parameters combine with AND; comma-separated date patterns combine with OR. The date range page also understands start/end in YYYY-MM-DD format.

## Export current selection

Both the main index and the scrolling date-range page include **Export Excel** and **Export JSON**. Exports contain every currently matching record, regardless of pagination, in current display order. The Excel workbook is a real .xlsx with a frozen header, autofilter, text cells, and columns Date, Agency, Category, Title and Link. JSON contains an array of objects with the same fields. Exports are generated in the visitor's browser; no server or third-party export library is needed. The link is preserved as URL text. Invalid XML control characters in legacy data are removed only from the Excel export to keep the workbook valid; JSON retains the original text.

## Local preview of the static site

Open a terminal in this public folder and run `py -3 -m http.server 8766 --bind 127.0.0.1`, then visit http://127.0.0.1:8766/. Do not double-click index.html directly: browsers restrict fetching local database and WASM files under file://. This preview uses Python only to serve static files; GitHub Pages does that in production.

## Verification

The bundled SQL.js engine was tested opening the real public database in Node.js. Queries returned all 12,593 migrated entries and both mapping tables. Project-relative URL resolution and private-table exclusion were tested. The local admin export endpoint returned a valid downloadable SQLite snapshot without modifying the master. The GitHub repository has not been changed or published, and a live GitHub Pages deployment was not tested.
