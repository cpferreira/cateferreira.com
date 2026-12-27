# Cate Ferreira · Product design portfolio

This repository is the working copy for cateferreira.com. Only the static files in `docs/` belong on the public website.

Run `node build.mjs` with Node 20 or later, then `python3 -m http.server 8784 --bind 127.0.0.1 --directory docs`. Open http://127.0.0.1:8784/ and test the train, project list, and direct links.

- Edit the train, navigation, contact details and drawings in `docs/index.html` and `docs/scripts/portfolio.js`. Keep JavaScript in local files because the production content security policy blocks inline scripts. Card descriptions live in `docs/scripts/shared.js`.
- Edit case studies in `cases/*.html`. Run the build and commit `docs/scripts/studies.js` with the source. Project navigation and media controls live in `docs/scripts/viewer.js`.
- The edit-order video in `docs/video/` shows a BBQ Salad added to a Caesar Salad order with pickup unchanged.

## Publishing

Use the private GitHub repository `cpferreira/cateferreira.com` and connect only this repository to Netlify. The production branch is `main`. The build command and public directory are defined in netlify.toml. Review deploy previews before merging. After connecting the site, verify the production URL and both cateferreira.com and www.cateferreira.com over HTTPS. Keep DNS at GoDaddy and preserve existing mail and verification records.

To roll back a release, revert the relevant commit on a branch, rebuild and review before merging. Avoid rewriting shared history.

The build generates docs/_headers for production and deployment URLs. Keep all site scripts in docs/scripts/ so they pass the script policy.
