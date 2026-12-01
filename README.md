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
pnpm test
pnpm build
```

Preview the production build locally.

```sh
pnpm preview
```

## Project Notes

- Site output is static (`astro build` to `dist/`).
- Language routes are under `/de` and `/en`.
- Global styles live in `src/styles/global.css`.
