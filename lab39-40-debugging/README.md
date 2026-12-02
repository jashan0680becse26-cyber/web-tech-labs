# Lab 39-40: Debugging with DevTools + Validation (CO6)

## Bugs seeded in `broken.html`
| # | Bug | Fix |
|---|-----|-----|
| 1 | `<h1>` closed with `</h2>` | Close with `</h1>` |
| 2 | CSS file name typo `stlye.css` | `style.css` (check Network tab -> 404) |
| 3 | `colour:white` invalid property | `color:white` |
| 4 | Missing `}` in `.box` rule | Add closing brace |
| 5 | Link typo `abuot.html` | `about.html` |
| 6 | Image missing `alt`, size | Add `alt`, `width`, `height` |
| 7 | Unclosed `<p>`, `<li>` | Close tags |
| 8 | `<button>` inside `<form>` closed wrongly | Close `</button>` and add `type` |
| 9 | Duplicate `id="contact"` | Make ids unique |
| 10 | Missing `lang`, `charset`, `viewport` | Add them in `<html>`/`<head>` |

## Steps
1. Open `broken.html`, press F12 -> Console / Network / Elements.
2. Validate at https://validator.w3.org (HTML) and https://jigsaw.w3.org/css-validator (CSS).
3. Fix, re-validate, confirm zero errors in `fixed.html`.
