# Sayan Mondal, portfolio

Personal site built with React 19, TypeScript, Vite and Motion.

## Run it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev       # local development
npm run check     # lint, tests and production build
npm run preview   # serve the production build
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content` | All the text and data. Most updates only need a change here |
| `src/sections` | One folder per page section, with its styles and demos |
| `src/components` | Header, footer and shared UI |
| `src/styles/global.css` | Colours, type and spacing |
| `src/service-worker.js` | Offline support. The build fills in the file list |
| `public/Sayan-Mondal-Resume.pdf` | The resume behind both download buttons. Replace it, keeping the name |

## Deploy

Every push to `main` runs the checks, builds the site and puts it live on GitHub Pages at
https://sayanmondal2807-spec.github.io. See `.github/workflows/deploy.yml`.

If the site moves to another address, update the canonical link, `og:url`, `og:image` and
structured data in `index.html`.
