# How the code works (beginner's guide)

You don't need to understand everything at once. Start with "The big idea," then jump to whichever feature you're curious about. To find a section in `index.html`, press **Ctrl+F** (or **Cmd+F** on a Mac) and search for its name.

---

## The files

| File | What it is |
|---|---|
| `index.html` | The whole app: HTML (structure), CSS (looks), JavaScript (behavior) |
| `sw.js` | The "service worker". It saves a copy of the app so it opens without internet |
| `manifest.webmanifest` | The app's name and icon, so phones can install it |
| `vendor/qrcode.js` | A free library that **draws** QR codes (MIT license) |
| `vendor/ocr/` | Tesseract, a free text reader (Apache license) for **Import from photo**. Runs on the device; see its README |
| `vendor/jsQR.js` | A free library that **reads** QR codes from the camera (Apache license) |
| `icons/` | The app icon |
| `CHANGELOG.md` | Patch notes |

## The big idea: one `db` object

All data lives in one JavaScript object called `db`:

```js
db = {
  students: [ {id, name, grade, slot, guardian, phone, notes, clubs, active, u} ],
  days:     { "2026-12-11": { studentId: {in:"15:05", out:"17:20", by:"Mom", t:...} } },
  clubs:    [ {id, name, type, grades, days, ...} ],
  slots:    [ {id:"u430", label:"Under 4:30", time:"16:30"}, ... ],   // pickup groups
  reminders:{ on, sound, checkin:"15:11", dinner:"16:30" },
  drills:   [ ...emergency roll call history... ],
  served:   { "2026-12-11": {n:14, t:...} },   // dinners served (the tap counter)
  emergency: null or the roll call happening right now
}
```

Every button does the same three steps:

1. **Change `db`**: for example, Check in sets `in` to the current time.
2. **`save()`**: writes `db` to the browser's storage on this device (`localStorage`).
3. **`render…()`**: redraws the screen from `db` (for example `renderDay()`).

Once you see that loop, most of the code reads the same way.

## Privacy lock (top of `index.html`)

```html
<meta http-equiv="Content-Security-Policy" content="... connect-src 'none' ...">
```

This tells the browser that the page may **never send data over the internet**. Even a bug couldn't upload student info, because the browser would block it.

## Feature by feature

**Today screen**: search `function renderDay`.
It loops through the pickup groups (Under 4:30, 5:00…), finds the kids in each one, and builds the table. `statusOf()` decides whether a kid is Here, Out, Absent, or Not in.

**Reminders and timers**: search `function tickTimers`.
It runs every 15 seconds. It updates the countdown and, if a reminder time just passed (within 20 minutes), shows the pop-up. It remembers which reminders already went off today so they don't repeat.

**Dinner count**: search `function staysForDinner`.
A kid counts if they're checked in, in the 5:00/5:30/6:00 or Bus group, and not picked up before dinner time.

**Importing (Excel, CSV, Paste)**: search `function mapRows`.
All three import types turn the data into rows (a list of lists), then `mapRows` figures out which column is Name, Grade, and so on. `isHeaderRow` decides whether the first row is titles (like "Name, Grade") or a real student. `importRecs` adds new kids and updates existing ones, matching by name.
Excel files are actually zip files full of XML, so `readXlsx` unzips them in the browser and reads the first sheet.

**Monthly report**: search `function buildReport`.
It goes through every day of the month and adds up, for each kid, days here, absences, minutes between check-in and check-out, late pickups, and dinners.

**Emergency roll call**: search `function emStart`.
It saves a snapshot of everyone checked in right now (`db.emergency`). Tapping a kid saves the time they were found. Because it's saved in `db`, the roll call comes back even if the app closes.

**PIN lock**: search `function hashPin`.
The PIN itself is never saved. The app saves a **hash**, which is a scrambled fingerprint of the PIN that can't be turned back into the PIN. To check a PIN, it scrambles what you typed the same way and compares. After 5 wrong tries, you have to wait.

**Phone-to-phone sync**: search `function syncPayload`.

1. `syncPayload` gathers today's check-ins (and the roster, for "Send everything").
2. `packPayload` squeezes it smaller (compression).
3. `chunkify` splits it into small pieces, each labeled like `EL1:abc123:2:7:...` ("part 2 of 7").
4. `drawQR` shows each piece as a QR code, flipping every half second.
5. On the other phone, the camera reads codes (`jsQR`), and `makeAssembler` collects the parts in any order.
6. `mergeSync` combines the data. **For each kid, the most recent change wins.** That's what the `t` (time changed) on each check-in is for.

## Try it yourself

1. Open `index.html` in VS Code (free).
2. Search for `const DINNER_FROM="17:00"` and change it to `"17:30"`.
3. Save, open the file in Chrome, and the dinner count now starts with the 5:30 group.

That's the same edit → save → reload loop real developers use.

## Testing

Before each release, the app was run through automated tests in a real browser:

- 3,000 QR codes drawn and read back
- 3,000 pairs of phones syncing both ways
- 3,000 random pasted lists
- 3,000 random taps around the app
- A test that tries to sneak code in through student names
- A speed test with 1,000 kids × 90 days
