<!-- README.md -->
# Chulha — café & restaurant billing (offline PWA)

Plain HTML/CSS/JS. No backend, no login, no build step. All data stays in the browser (IndexedDB).

## Deploy on Vercel
Upload this folder as-is (Framework preset: **Other**, no build command, output = root).
`vercel.json` stops `sw.js` from being cached so updates reach users.

After you change any file, bump `VERSION` at the top of `sw.js` so installed apps pick up the new version.

## Files
- `index.html` — the whole app
- `manifest.json` — install on phone/tablet
- `sw.js` — offline cache
- `icons/`, `apple-touch-icon.png` — app icons
- `libs/` — jsPDF, html2canvas, QR code generator, Inter + Hind Siliguri fonts (all local, licences included)

## Thermal printing
Bills and KOTs print through the device's print dialog, sized exactly to 58 mm or 80 mm paper.
- **Android:** install your printer's print-service app (or a generic one such as RawBT) and pick it in the print dialog.
- **Windows / Mac:** install the printer driver and set paper size to 58 mm / 80 mm roll, margins none.
Because the page reaches the printer as an image, Bengali prints correctly on any thermal printer.

## Sample data
A sample café menu (15 items, 4 categories), 8 tables and sample restaurant details load on first run.
Settings → Data safety → **Clear sample data** removes the sample menu and all demo orders/bills.
Replace the sample GSTIN / FSSAI / UPI in Settings before real use.
