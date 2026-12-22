# lokxy.io

The website of [Lokxy](https://github.com/paulojmdias/lokxy), served at
[lokxy.io](https://lokxy.io): the landing page and the documentation, built with
[Astro Starlight](https://starlight.astro.build/).

## Where the docs live

The documentation is written in the Lokxy repository under
[`docs/`](https://github.com/paulojmdias/lokxy/tree/main/docs), next to the code it describes.
This repository holds only the site around it: `scripts/sync-docs.mjs` copies those pages in at
build time, so to fix or add a docs page, open a pull request on
[paulojmdias/lokxy](https://github.com/paulojmdias/lokxy).

Changes here are for the landing page (`src/pages/index.astro`), the theme, the sidebar
(`astro.config.mjs`) and the build.

## Build locally

You need Node.js 22.23.4 or newer and a checkout of Lokxy with its git history (the page dates come
from it):

```shell
git clone https://github.com/paulojmdias/lokxy
npm ci
npm run dev     # local preview with live reload
npm run build   # the static site, into dist/
```

The build reads the Lokxy checkout from `./lokxy`; set `LOKXY_DIR` to use another path.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to
`main`, when the Lokxy docs change, and once a day.

The repository settings, GitHub Pages and DNS are managed in a separate infrastructure repository.

## License

The site is under [Apache 2.0](LICENSE), like [otelsight.io](https://github.com/otelsight/otelsight.io),
which it derives from. Lokxy itself, and its documentation, are under
[GPLv3](https://github.com/paulojmdias/lokxy/blob/main/LICENSE).
