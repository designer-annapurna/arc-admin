# Arc Admin

Admin app for Arc Log (https://app.theabhinavarc.com/).
Live: https://admin.theabhinavarc.com/

The page loads `admin.js`, `app.js`, `imgs.js` and the exercise images from the `arc-log` site on the same origin. This repo only holds the page, its manifest, icons and service worker, so the admin app has its own install scope (`/arc-admin/`), outside the user app's (`/arc-log/`).
