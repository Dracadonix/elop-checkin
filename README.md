# ELOP Check-In / Check-Out

A free after-school (ELOP) check-in and pickup log that works on laptops and phones, with or without internet.

- Check-in and check-out with one tap, with times recorded automatically
- Pickup groups: **Under 4:30, 5:00, 5:30, 6:00, Bus**. Kids still there after their group's time turn red
- **Clubs & sports**: set the grades and days for each one, assign students one at a time or a whole grade at once, then filter the Today view to one club
- Import a roster from Excel (.xlsx) or CSV (read on the device, never uploaded), export daily or date-range logs to Excel, print a daily sheet

- 🚨 **Emergency roll call**: one tap lists everyone on site as a checklist, with a timer and a drill log
- 🔐 **PIN lock** for each device
- 📊 **Monthly reports**: attendance, hours, late pickups and dinners per student, plus daily totals
- 📲 **Phone-to-phone sync** by QR code, with no internet
- 📋 **Paste a list** from Sheets, Excel, Docs or a PDF
- 📷 **Import from photo**: snap a printed class list and the names are read on the device (no upload, works offline), then you check them before importing

New to code? See **[CODE-GUIDE.md](CODE-GUIDE.md)**.

## Privacy: student data stays on the device

This repo only holds the app's code. Student names, check-ins and clubs are saved **inside the browser on each device** and are never uploaded anywhere. The page's security policy (`connect-src 'none'`) blocks it from sending data over the network.

- Each device keeps its own data, so a laptop and a phone don't share lists.
- **Never commit a roster or backup file to this repo** (`.gitignore` blocks `.csv` and `.json` files).
- Clearing the browser's site data deletes the list, so use **Data & Backup → Download full backup** regularly.
- Check your district's rules on storing student info on personal devices.

## Install it (works offline after this)

Open the site link once while online, then:

- **iPhone (Safari):** Share → **Add to Home Screen**
- **Android (Chrome):** ⋮ menu → **Install app** / **Add to Home screen**
- **Laptop (Chrome/Edge):** click the install icon in the address bar

After that, it opens from the home screen or app list with no internet. It updates itself the next time it's opened online.

## Host your own copy (GitHub Pages)

1. Create a new **public** repo and upload every file in this folder (keep the `icons` folder).
2. Go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, pick `main` / root, and save.
3. After a minute, the site is live at `https://<your-username>.github.io/<repo-name>/`.

When you change the app, bump `CACHE` in `sw.js` (e.g. `v1` → `v2`) so installed copies pick up the update.

## Releasing an update

1. Make your changes.
2. In `index.html`, bump `APP_VERSION` and add an entry at the top of `PATCH_NOTES`. Everyone sees a "What's new" pop-up the next time they open the app.
3. Add the same notes to `CHANGELOG.md`.
4. Bump `CACHE` in `sw.js` (e.g. `v2` → `v3`) so installed copies download the new version.

> Not affiliated with, endorsed by, or supported by HUSD.

## License

© 2026 Dracadonix. All rights reserved. The code is visible for review only. Using, copying, or hosting it requires written permission. See [LICENSE](LICENSE).
