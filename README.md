# Arc Admin

Admin app for Arc Log (client app: https://app.theabhinavarc.com/, repo `arc-log`).
Live: https://admin.theabhinavarc.com/ (GitHub Pages, custom domain in `CNAME`).

Written from scratch on 22 Dec 2026 (v200). Vanilla JS modules, no build step.

| File | What is in it |
|---|---|
| `index.html` | page shell, theme before the first paint |
| `admin.css` | the look, both themes |
| `ui.js` | icons, routes and back button, sheets, toasts, motion |
| `data.js` | everything that talks to Firebase |
| `coach.js` | coaching logic: AI prompts, reading AI answers, food list, targets, PDF |
| `admin.js` | pages: Aaj, Clients, one client, Paise, Settings |
| `coachpages.js` | pages: week, training plan, diet, workouts, body, forms |
| `lang.js`, `en.js` | Hinglish and English: the Hinglish text in the code is the key, `en.js` has the English |
| `sw.js` | offline copy of the app (never of client data) |
| `img/` | the coach photo, night and day |

The exercise list, exercise pictures and the PDF code come from the client app's site.
New version: change `v=201` in `index.html`, in the imports of all `.js` files, and `V` in `sw.js`.
