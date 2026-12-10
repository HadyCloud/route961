# Route 961 — site web

Street food libanaise, 40 place de la Nouvelle Aventure, 59000 Lille (métro Gambetta).

Built in the MAGIE structure of the restaurant blueprint (arches, ornament under headings,
pinned signature trio, roman numerals, reviews marquee, arch map, Instagram grid, FAQ),
restyled with Route 961's own identity: burgundy shopfront, logo red, poster cream,
Oswald (the "ROUTE" wordmark), Outfit ("Destination liban") and Yellowtail (the posters' brush script).

## Pages
- `/` accueil · `/carte` la carte · `/infos` infos pratiques · `/sitemap.xml`
- Languages: FR (default) · EN · AR (right to left), saved in localStorage `r961-lang`.

## Develop
```sh
npm install
npm run dev
npm run build
```

## Stack
TanStack Start, React 19, Tailwind CSS v4, react-i18next, GSAP. Built for Cloudflare Workers
(`wrangler.jsonc` name `route961`): `npm run build` then `npx wrangler deploy` (not done yet).

## Content
- Facts, photos and reviews come from the restaurant's own Instagram (@route961.fr) and Google profile.
- Everything still to validate with the owner is listed in `docs/CONTENT_TO_CONFIRM.md`.
