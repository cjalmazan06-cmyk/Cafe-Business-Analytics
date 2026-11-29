# Cafe Analyst

Offline cafe analysis app: import POS exports or type in figures, get a short diagnosis, ranked actions and one-off reports. Plain HTML, CSS and JavaScript. No build step, no server, no accounts.

## Reports

| Report | What it gives you |
|---|---|
| Full mini-study | One brief case study: summary, scope and data level, change since last period, benchmarks, profit walk, diagnosis, menu and demand, break-even and stress test, tax regime, SWOT and Five Forces, dated action plan, data to collect next |
| Performance snapshot and prime cost | KPIs against benchmarks, profit walk, diagnosis, ranked actions |
| Break-even analysis | Guests and sales needed per day, margin of safety, what-if scenarios |
| Price and cost shock | Effect of bean, milk or wage increases and how much to reprice |
| Tax regime comparison | 8% option against graduated rates plus percentage tax |
| Menu engineering | Stars, plowhorses, puzzles and dogs |
| Sales patterns | Hourly and weekday demand, payment and order-type mix, discounts and voids (needs a POS import) |
| SWOT analysis | Four boxes, each item tagged Data, Reference, Owner or Assumed; add your own notes |
| Porter's Five Forces | Rubric-scored pressure from rivals, new entrants, suppliers, buyers and substitutes, from your answers plus your data |

Every business is a separate workspace. SWOT notes and market answers are saved per business; figures are saved per period. Any report can be printed or saved as PDF from its page.

Live address once Pages is on: `https://cjalmazan06-cmyk.github.io/Cafe-Business-Analytics/`

## Publish on GitHub Pages

1. Upload the contents of this folder to the repository root: `index.html`, `sw.js`, `manifest.webmanifest`, `icons/`, `README.md` (and `.nojekyll`, `.gitignore` if your system shows hidden files).
   - Web upload: **Add file > Upload files**, drag everything in (including the `icons` folder), commit.
2. **Settings > Pages**: Source **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
3. Wait a minute or two, then open the address above.

All paths are relative, so the app also works from a subfolder of another repository.

## Importing POS exports

Open the **POS import** tab, choose the export files (or drop them on the box), check the preview, then click **Import**.

- **Formats read:** CSV, TSV, TXT, Excel `.xlsx`, JSON. Older `.xls` files must be saved as `.xlsx` or CSV first.
- **Layouts detected:** one row per item sold, one row per order, daily totals, or item totals. You can correct the detected columns before importing.
- **Several devices:** select all the devices' files together. Orders are counted once by order ID and device, so importing the same file twice is safe. Choose "Replace" to rebuild a period from scratch.
- **Months:** rows are filed under the period for their date; missing periods are created automatically.
- **What is stored:** compact totals per period (hours, weekdays, payment and order-type mix, item units, discounts, voids), not every raw row.
- **Android:** once installed, you can share a file to Cafe Analyst from your Files app and it opens the import preview. iPhones do not support this; use **Choose files** instead.

### Recommended export format for the POS

One row per item sold, UTF-8 CSV:

| Column | Meaning |
|---|---|
| `order_id` | Unique per order (and per device if several devices sell) |
| `datetime` | Local time, for example `2026-11-03 14:35` |
| `device` | Name of the device or counter |
| `cashier` | Optional |
| `channel` | `dine-in`, `takeout` or `delivery` |
| `item` | Item name as on the menu |
| `category` | Coffee, Other drinks, Food, Ice cream |
| `qty` | Units on the line |
| `unit_price` | Plain number, no peso sign |
| `discount` | Peso discount on the line, 0 if none |
| `line_total` | qty x unit_price, before the discount |
| `payment` | `cash`, `gcash`, `maya` or `card` |
| `status` | `paid`, `void` or `refund` |

The template can be downloaded from the POS import tab.

## Install on a phone or tablet

- **Android (Chrome):** open the link, menu, **Install app**.
- **iPhone or iPad (Safari):** open the link, **Share**, **Add to Home Screen**.

Open it once online. After that it works offline.

## Layout and accessibility

- Wide screens get a sidebar; phones get a compact top bar and a bottom tab bar within thumb reach.
- Light and dark themes follow the device setting. Animations are short and switch off when the device asks for reduced motion.
- Money fields show thousands separators when you leave the field. The status bar under Data shows when changes are saved.
- Long tables turn into stacked cards on phones. Text colors meet WCAG AA contrast in both themes.

## Updating

1. Edit the files and commit.
2. Change the version in two places so phones fetch the new copy: `APP_VERSION` in `index.html` and `CACHE` in `sw.js` (for example `1.2.1`).
3. Open the app online once; the new version loads on the next launch.

## Privacy and data

- Business data is stored only in each device's browser storage. It is never sent anywhere and is never in the repository.
- The code is public if the repository is public, but it contains no business data.
- Do not commit backup or export files. `.gitignore` skips `cafe-analyst-backup-*.txt` and `*.csv`.
- Moving data between devices: **Businesses > Back up** and **Restore from file**. Backups include imported POS totals.
- Clearing browser data deletes everything. Back up regularly; the app shows the date of your last backup.
- Several apps on the same `github.io` address share one browser storage allowance. This app prefixes its keys with `ca:`.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `sw.js` | Offline cache and Android share receiver |
| `manifest.webmanifest` | Install details, icons and share target |
| `icons/` | App icons (192, 512 and Apple touch icon) |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |
