# Planet Estra

Source for the new [planetestra.com](https://www.planetestra.com/), built with [Eleventy](https://www.11ty.dev/) from the V1.2 design handoff. This repository is public, so keep unpublished story material out of it.

## How it's organized

| Path | What it is |
|---|---|
| `src/` | Pages (`.njk`) and tales (`.md`) |
| `src/the-five-nations/` | The full text of each nation page and its subpages (`.md`). Their shared layout is `src/_includes/layouts/nation.njk` |
| `src/_data/nations.json` | Short facts and summaries about the five nations, used on all pages |
| `src/_data/timeline.json` | The public timeline |
| `src/_data/map.json` | City list and the clickable nation names on the map |
| `src/_data/redirects.json` | Old addresses and where they now lead |
| `src/_includes/` | Shared page layouts and components |
| `css/`, `js/`, `assets/` | Styles, scripts, fonts, flags, map and artwork |

## Working on it locally

```
npm install
npm start        # live preview at http://localhost:8080
npm run build    # writes the finished site to _site/
npm run check    # checks links and house style in _site/
```

## House style

- Dates use Epoch and Turn only, with no leading zeros: `2E 1575T`. A Turn is a year. Anything shorter uses ordinary months, days and hours.
- Flags follow the colors of the original flag files. Do not recolor them to match a page.
- Each picture in `assets/images/` has a full-size copy and, except `hero` and `system`, an 800px copy (`lyrr-800.jpg`). Replace both together.
- In Decision Day art, Jamil has a deep brown complexion in every light.
- Write Xanthean, Ghoragorod and Taliyah.

## Publishing

`site.url` in `src/_data/site.json` is the public address, used for canonical links, the sitemap and link previews.

Pushing to `main` builds the site and publishes it to the preview address, https://ryansmithsays.github.io/estra/. The preview asks search engines not to list it. That stops once the site moves to planetestra.com.

One-time setup: in the repo, **Settings → Pages → Source: GitHub Actions**.
