# DianaTodea.com

Dark editorial personal website for engineering, open source, observability and community.

## Run locally
```sh
npm install
npm run dev
```

## Build
```sh
npm run build
```

## Before publishing
- Replace the LinkedIn and other social URLs in `src/data/site.ts`.
- Verify all professional roles, dates and project descriptions before publishing.
- Add articles, projects, talks and community entries under `src/content/`.
- Add your own images under `public/images/`.
- Create a GitHub repository named `dianatodea.com`, enable Pages with GitHub Actions, and configure DNS for your custom domain.

The site uses Astro and static output. Hosting on GitHub Pages can be free; domain registration and renewal normally cost extra.

Do not republish third-party articles in full without permission. Link to the original publication or write a short attributed summary.
