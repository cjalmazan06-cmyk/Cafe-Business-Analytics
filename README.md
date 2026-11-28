# Cafe Analyst

Offline cafe analysis app: enter sales and costs, get a short diagnosis, ranked actions and one-off reports (prime cost, break-even, price shock, tax regime, menu engineering). Plain HTML, CSS and JavaScript. No build step, no server, no accounts.

## Publish on GitHub Pages

1. Create a new repository (for example `cafe-analyst`). Public is fine; see "Privacy" below.
2. Upload the contents of this folder to the repository root: `index.html`, `sw.js`, `manifest.webmanifest`, `icons/`, `.nojekyll`, `.gitignore`, `README.md`.
   - Web upload: **Add file > Upload files**, drag everything in (including the `icons` folder), commit.
3. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. Wait a minute or two. The app is at `https://<your-username>.github.io/cafe-analyst/`.

Already have a repo with your POS? You can instead put these files in a subfolder (for example `cafe-analyst/`) and the app will be at `https://<your-username>.github.io/<repo>/cafe-analyst/`. All paths in the app are relative, so both layouts work.

## Install on a phone or tablet

- **Android (Chrome):** open the link, menu, **Install app**.
- **iPhone or iPad (Safari):** open the link, **Share**, **Add to Home Screen**.

Open it once online. After that it works offline.

## Updating

1. Edit the files and commit.
2. Change the version in two places so phones fetch the new copy: `APP_VERSION` in `index.html` and `CACHE` in `sw.js` (for example `1.1.1`).
3. Open the app online once; the new version loads on the next launch.

## Privacy and data

- Business data is stored only in each device's browser storage. It is never sent anywhere and is never in the repository.
- The code is public if the repository is public, but the code contains no business data.
- Do not commit backup files. `.gitignore` already skips `cafe-analyst-backup-*.txt` and `*.csv`.
- Browser storage is per device and per browser. Moving data between devices is done with **Businesses > Back up** and **Restore from file**.
- Several apps on the same `github.io` address share one browser storage allowance. This app prefixes its keys with `ca:`, so it will not overwrite another app's data.
- Clearing browser data deletes everything. Back up regularly (the app shows the date of your last backup).

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `sw.js` | Offline cache |
| `manifest.webmanifest` | Install details (name, icons, colors) |
| `icons/` | App icons (192, 512 and Apple touch icon) |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |
