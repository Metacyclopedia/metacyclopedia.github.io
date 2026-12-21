# Metacyclopedia

Source for [metacyclopedia.github.io](https://metacyclopedia.github.io/), a community reference site for the Sondors Metacycle electric motorcycle: parts, programming the controller, manuals, software, and fixes for common problems.

Built with [Astro](https://astro.build/) and [Bun](https://bun.sh/).

## Run locally

```sh
git clone https://github.com/Metacyclopedia/metacyclopedia.github.io.git
cd metacyclopedia.github.io
bun install
bun run dev
```

Then open http://localhost:4321.

Pages are in `src/pages/`; downloads, images, and other static files are in `public/`.

## Build and test

```sh
bun run build   # writes the site to dist/
bun test        # unit tests, plus checks of dist/ when it exists
```

## Deploy

Pushing to `master` runs the GitHub Actions workflow, which builds the site and publishes `dist/` to the `gh-pages` branch, served by GitHub Pages. Pull requests are built and tested but not deployed.

The optional `INDEXNOW_KEY` repository secret enables [IndexNow](https://www.indexnow.org/) submission of changed pages during deploys.

## License

[MIT](LICENSE.md)
