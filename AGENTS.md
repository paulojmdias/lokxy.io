# AGENTS.md

Guidance for AI coding agents working on the lokxy.io site.

## What this is

The [lokxy.io](https://lokxy.io) website: an Astro Starlight site with a landing page
(`src/pages/index.astro`) and the Lokxy docs. The docs are not written here: they live in
[paulojmdias/lokxy](https://github.com/paulojmdias/lokxy) under `docs/` and are copied in at build
time. The architecture is the one of [otelsight.io](https://github.com/otelsight/otelsight.io).

## Layout

```
astro.config.mjs        Starlight config: sidebar, head, edit links
scripts/sync-docs.mjs   copies docs/ from a lokxy checkout into src/content/docs and public/
src/pages/              landing page, 404, llms.txt
src/components/         Head and PageTitle overrides
src/theme.css           the design tokens; src/styles/landing.css uses them
src/assets/             the header logo, copied from docs/assets/brand/ in lokxy
.github/workflows/deploy.yml   build on push, PR, docs-changed dispatch and daily; deploy to Pages
```

## Build

Node 24 (CI); `package.json` engines require 22.23.4 or newer.

```sh
git clone https://github.com/paulojmdias/lokxy   # or point LOKXY_DIR at a checkout
npm ci && npm run build                          # into dist/
LOKXY_DIR=../lokxy npm run dev                   # local preview
```

The checkout needs full git history: each page's "last updated" date is its last commit there.
The build fails on a page whose search title is over 60 characters (with the ` | lokxy` suffix) or
whose description is not 70 to 160.

## Rules

- Never edit the docs here. `src/content/docs/`, `public/assets/` and `public/robots.txt` are
  generated on every build; change `docs/` in paulojmdias/lokxy instead.
- Repository settings, GitHub Pages, the custom domain, branch rules and DNS are managed in a
  separate infrastructure repository. Do not change them here, and do not add a CNAME file.
- The build job is named `build`: the `main` ruleset requires that check.
- Packages are pinned to exact versions with `package-lock.json`; Dependabot bumps them. Do not
  use ranges.
- Actions are pinned by commit SHA with the tag in a comment.
- Conventional Commits.
- Do not post AI-generated comments on issues or PRs, do not write PR descriptions for the human,
  and disclose substantial AI help with an `Assisted-by:` trailer, never `Co-authored-by:`.
- No em or en dashes in copy or comments.
- No model identifiers in code, copy or commits.
- Write `Lokxy` in prose, and `lokxy` for the binary, the image and the wordmark.
- Magenta is the only accent. Borders, not shadows. No gradients. No Grafana or Loki logos.
- Do not describe a feature that Lokxy does not have. Check its code.
