# Cate Ferreira · Product design portfolio

This repository is the working copy for cateferreira.com. Only the static files in `docs/` belong on the public website.

Run `node build.mjs` with Node 20 or later, then `python3 -m http.server 8784 --bind 127.0.0.1 --directory docs`. Open http://127.0.0.1:8784/ and test the train, project list, and direct links.

- Edit the train, navigation, contact details and drawings in `docs/index.html` and `docs/scripts/portfolio.js`. Keep JavaScript in local files because the production content security policy blocks inline scripts. Card descriptions live in `docs/scripts/shared.js`.
- Edit case studies in `cases/*.html`. Run the build and commit `docs/scripts/studies.js` with the source. Project navigation and media controls live in `docs/scripts/viewer.js`.

## Publishing

The site publishes to GitHub Pages. Every change to `main` runs `.github/workflows/publish.yml`, which builds the case studies and publishes `docs/`. In the repository settings, Pages must use GitHub Actions as its source. Follow each run in the Actions tab, then check the live site. Keep DNS at GoDaddy and preserve existing mail and verification records.

To edit a case study in the browser, open its file in `cases/`, press the pencil, and commit. The build runs on GitHub.

Netlify still hosts cateferreira.com until the domain is moved to GitHub Pages. After that, remove `netlify.toml` and the `_headers` step in `build.mjs`; GitHub Pages ignores both.

To roll back a release, revert the relevant commit on a branch, rebuild and review before merging. Avoid rewriting shared history.

The build generates docs/_headers for production and deployment URLs. Keep all site scripts in docs/scripts/ so they pass the script policy.
