# Cate Ferreira · Product design portfolio

This repository is the working copy for cateferreira.com. Only the static files in `docs/` belong on the public website.

Run `node build.mjs` with Node 20 or later, then `python3 -m http.server 8784 --bind 127.0.0.1 --directory docs`. Open http://127.0.0.1:8784/ and test the train, project list, and direct links.

- Edit the train, navigation, contact details and drawings in `docs/index.html`. Card descriptions live in `docs/shared.js`.
- Edit case studies in `cases/*.html`. Run the build and commit `docs/studies.js` with the source. Project navigation and media controls live in `docs/viewer.js`.
- The edit-order video in `docs/video/` shows a BBQ Salad added to a Caesar Salad order with pickup unchanged.
