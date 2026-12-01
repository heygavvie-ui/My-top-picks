# Adding a new catalog (a "drop")

Each update is its own folder inside `drops/`. You never touch the old stuff.

**Easy way (phone friendly):** open `add-drop.html`, choose the new photos, fill in name, link, price and category, tap Download. Unzip it.
**By hand:** make a folder like `drops/2026-12-08/`, put the photos in it, and add a `products.js` (copy `drops/EXAMPLE-products.js`).

Then:
1. Upload the new folder into `drops/` on GitHub.
2. Open `drops/drops.js` and add the folder name to the list, newest last: `var DROPS=["2026-12-08"];`

The shop shows the new items, and the "New in" chip finds the latest drop. Only `n` (name), `u` (link) and `img` are required. Everything else is optional: `s` shop, `g`/`c` category, `p` price, `kw` search words.
