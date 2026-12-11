# SYSHHB IT Purchase Tracker

Static web app (no build step). Works on GitHub Pages as is.

## Folders
- `index.html`: page shell and security policy (CSP).
- `css/style.css`: main styles. `css/overrides.css`: later theme and layout tweaks.
- `js/`: scripts, loaded in the order listed in `index.html` (order matters, do not reorder).
  - `core.js`: steps, list, dashboard, Delivery Order / Invoice parts, Indent vendor reminder
  - `dialog-budgets-notify.js`: purchase form, budgets, auto-fill, notifications
  - `print-forms.js`: Borang 601, 602 and T-607 printing, fill-in view, user guide pages
  - `report-viewer.js`: purchase report, document viewer
  - `onedrive-word-export.js`: OneDrive copy, Word (.docx) export
  - `data-admin.js`: export/import, login, audit, backup, recycle bin, completion e-mail, reports, comments
  - `language-suppliers-budget.js`: BM/EN, dark mode, supplier list, budget report
  - `boss-approval.js`: Boss approval for Borang 601
  - `guide-rental-notify.js`: user guide, rental, new-purchase notification, sidebar
  - `msal-browser.min.js`: Microsoft sign-in library (do not edit)
- Files not in this folder but still needed in the repo: `manifest.json`, `apple-touch-icon.png`, `syshhb-*.css`, other shared files you already have.

## Publishing
Settings > Pages > Deploy from branch > `main` / root. The sign-in redirect address stays the same as long as the site URL is unchanged.

## After editing a file
Browsers cache files. Change the `?v=` number on that file's line in `index.html` (for example `?v=20261211` to `?v=20261212`) so everyone gets the new version.

## Security policy
Scripts must come from this site (`script-src 'self'`), so there are no script hashes to update after edits.
