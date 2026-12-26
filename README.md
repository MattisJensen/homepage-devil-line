# Devil-Line Windsurfing Homepage

Astro-based static website for Devil-Line Windsurfing.

## Requirements

- Node.js 24 LTS (used by GitHub Pages)
- pnpm 12 (exact version in `package.json`)

## Development

Install dependencies and start the local dev server.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Build

Check types, run tests, and create a production build.

```sh
pnpm check
pnpm build
pnpm test
```

Preview the production build locally.

```sh
pnpm preview
```

## Project Notes

- Site output is static (`astro build` to `dist/`).
- Language routes are under `/de` and `/en`.
- Global styles live in `src/styles/global.css`.

## Instagram feed

The homepage links to [@teamdevilline](https://www.instagram.com/teamdevilline/) even without credentials. A configured build fetches up to six recent posts through the [Instagram API with Instagram Login](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api). It creates local square WebP previews, using thumbnails for videos. Visitors only contact Instagram by following a link.

1. Use a Business or Creator account for @teamdevilline. Authorize it in a Meta app with Instagram Login and the `instagram_business_basic` permission. Generate a long-lived Instagram user access token for this account.
2. In GitHub Actions settings, add the repository **secret** `INSTAGRAM_ACCESS_TOKEN`. Never use a public environment variable or commit credentials. For local builds, pass the same variable through the shell environment.
3. Set the repository **variable** `INSTAGRAM_ENABLED` to `true` for daily rebuilds at 05:23 UTC. The schedule takes effect on the default branch. Push and manual builds also refresh the feed when a token is available.
4. Renew the token before its expiration and replace the secret. Rebuild to pick up removed posts immediately. If Meta is unavailable or the token expires, the build warns and keeps the profile link. Individual unavailable previews are skipped.

## External media

YouTube and Google Maps are off by default. Open the media settings from a placeholder or the footer. The browser remembers each choice for 180 days. Changing it removes disallowed frames immediately. With browser storage blocked, choices apply only on the current page. With JavaScript disabled, direct external links are still available.

Run `pnpm test` after `pnpm build` so the media tests can inspect the generated pages in `dist/`.

For browser checks, open the Spots page with cleared site data and inspect network requests. Check that neither provider loads before consent or after rejection. Enable each service separately, switch languages and withdraw consent in the footer. Check that only permitted frames remain.
