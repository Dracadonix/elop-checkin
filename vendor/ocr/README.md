# On-device text reader (OCR)

Used by **Roster → Import from photo**. Everything here runs inside the browser on the device; photos are never uploaded.

| File | From | License |
|---|---|---|
| `tesseract.min.js`, `worker.min.js` | [tesseract.js](https://github.com/naptha/tesseract.js) v7.0.0 (npm) | Apache-2.0 (`LICENSE-tesseract.js.md`; bundled helpers are MIT/BSD, see headers) |
| `tesseract-core-simd-lstm.wasm.js`, `tesseract-core-lstm.wasm.js` | [tesseract.js-core](https://github.com/naptha/tesseract.js-core) v7.0.0 (npm), Tesseract OCR engine compiled to WebAssembly | Apache-2.0 (`LICENSE-tesseract.js-core.txt`) |
| `eng.traineddata.gz` | [@tesseract.js-data/eng](https://www.npmjs.com/package/@tesseract.js-data/eng) v1.0.0, `4.0.0_best_int` (Tesseract `tessdata_best` English, integer) | Apache-2.0 |

The app always passes local paths for the worker, engine and language data, so tesseract.js never falls back to its CDN.
To update: download the same files from npm and replace them, then bump `CACHE` in `sw.js`.
