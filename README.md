# Kurdish — A Living Language

[English](https://razhanhameed.github.io/kurdish-a-living-language/en/) · [Kurmancî](https://razhanhameed.github.io/kurdish-a-living-language/kmr/) · [سۆرانی](https://razhanhameed.github.io/kurdish-a-living-language/ckb/)

![A figure in embroidered red overlooking a river valley at sunset](public/highlands-medium.webp)

Why does *water* sound different in two Kurdish speech samples? How did a magazine help shape an alphabet? What changes when a voice becomes a written text?

This independent research preview explores Kurdish language, writing and cultural memory. Start with [Water, night, name](https://razhanhameed.github.io/kurdish-a-living-language/en/stories/water/), hear a speaker in the [listening room](https://razhanhameed.github.io/kurdish-a-living-language/en/listen/), or search the [encyclopedia](https://razhanhameed.github.io/kurdish-a-living-language/en/encyclopedia/). The collection includes six interactive galleries, 207 word comparisons, six variety portraits and 27 chapter guides. Source notes distinguish observations about individual samples from wider claims.

## Run locally

Use Node.js 24 LTS and npm. No credentials, PDF or private review file are needed to explore the site.

```sh
npm ci
npm run dev
```

Open the URL printed by Astro. For a production preview:

```sh
npm run check
npm run test:release
npm run build
npm run preview
```

Astro generates static HTML in `dist/`. `src/pages/` defines the routes, `src/components/` contains the interactive exhibits, and `src/data/`, `src/records/` and `src/translations/` hold the content. The site uses TypeScript, Three.js and locally served fonts and audio.

## Publishing

GitHub Pages serves the root of the `gh-pages` branch. `main` contains the source, not a deployment. To preview the project URL locally, set `PAGES_BASE` for both commands:

```sh
export PAGES_BASE=/kurdish-a-living-language/
npm run build
npm run preview
```

For maintainers, `npm run --silent review:prepare` prints a blank template for the current build. Keep the completed `edition-review.json` private. A clean checkout has no signed decisions, so its local approval count starts at zero. Reader feedback is welcome but optional.

`npm run release` rebuilds and checks the exact edition, evidence, recording permissions, accessibility and language approvals. It does **not** upload anything. After it passes, publish only the contents of `dist/` and an empty `.nojekyll` file at the root of `gh-pages`. Never publish the working directory, private register, reviewer exports, tokens, or the source book.

## Sources and corrections

The exhibition draws on [*The Oxford Handbook of Kurdish Linguistics*](https://doi.org/10.1093/oxfordhb/9780197788936.001.0001). It is not an Oxford University Press publication or a copy of the handbook. AI assisted with writing, translation, illustration and editorial review. The recordings are human speech.

- Word comparisons adapt the [Kurdish Swadesh lists](https://en.wiktionary.org/wiki/Appendix:Kurdish_Swadesh_lists) by Wiktionary contributors. The five credited Lingua Libre recordings are by Dildadil. These materials are covered by [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); see each entry for its source and attribution.
- Base geography uses public-domain [Natural Earth](https://www.naturalearthdata.com/) data. Illustrations are interpretive, not documentary.
- See [sources and methods](https://razhanhameed.github.io/kurdish-a-living-language/en/about/) for further credits and limits on reuse. No single license covers all materials.

For corrections, [open an issue](https://github.com/RazhanHameed/kurdish-a-living-language/issues) with the page URL, language, suggested wording and a supporting source when available. Please keep personal information and private review files out of public issues.
