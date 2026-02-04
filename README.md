# ∑ Calculator

A simple web-based calculator built with HTML, CSS and JavaScript.

## Files

- `index.html` — UI and button layout
- `style.css` — Styles
- `script.js` — Calculator logic

## Run

Open `index.html` in a browser (double-click or serve with a static file server).

## Usage / Quick tests

- Click number buttons and operators, then `=` to compute.
- Click `C` to clear.
- Supports decimals (use `.`).
- Division by zero displays `Error` in the display.

## Notes for developers

- The calculator display is an `<input class="display">`; the script updates `display.value`.
- Buttons include `data-value` attributes but the script currently reads the button text content.

If you want, I can also run a quick manual test checklist or commit these changes for you.
