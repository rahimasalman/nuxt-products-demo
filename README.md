# Nuxt Products Demo

A small [Nuxt 4](https://nuxt.com/docs/getting-started/introduction) app that lists products from [Fake Store API](https://fakestoreapi.com), with a product details page, layouts, a custom error page and a few server API routes. Styled with Tailwind CSS via `@nuxtjs/tailwindcss`.

## Requirements

- Node.js `^22.22.3`, `^24.15.0` or `>=26` (required by Nuxt 4.7)
- npm — the project uses `package-lock.json` and npm `overrides` (see [Security overrides](#security-overrides)), so other package managers won't apply the same pinned versions.

## Setup

Install the dependencies:

```bash
npm install
```

To use the currency endpoint, create a `.env` file in the project root with a [currencyapi.com](https://currencyapi.com) key:

```bash
CURRENCY_API_KEY=your-api-key
```

Without it, `/api/currency/:code` returns `401`.

## Development Server

Start the development server on `http://localhost:4000`:

```bash
npm run dev
```

## Production

Build the application for production:

```bash
npm run build
```

Locally preview the production build:

```bash
npm run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Project Structure

Nuxt 4 uses the `app/` directory for application code; `server/` and `public/` stay at the project root.

```
app/
  assets/css/tailwind.css   # Tailwind entry + shared .btn / .card styles
  components/               # ProductCard, ProductDetails
  layouts/                  # default, products
  pages/                    # /, /about, /products, /products/[id]
  error.vue                 # custom error page
server/
  api/currency/[code].js    # GET  /api/currency/:code — latest rate from currencyapi.com
  api/test.js               # POST /api/test?name=... with JSON body { "age": ... }
public/
nuxt.config.ts
```

## Security Overrides

`package.json` pins some transitive dependencies to patched versions until upstream packages update their ranges:

| Override                       | Pulled in by                                                | Reason                                     |
| ------------------------------ | ----------------------------------------------------------- | ------------------------------------------ |
| `tar`                          | `nitropack → @vercel/nft → @mapbox/node-pre-gyp`            | path traversal / DoS advisories in tar 7.x |
| `readdir-glob`                 | `nitropack → archiver`                                      | ReDoS advisories in its `minimatch` 10.x   |
| `glob` inside `replace-in-file` | `@nuxtjs/tailwindcss → tailwind-config-viewer` (dev only)   | glob 7.x advisories (no patched 7.x)       |
| `rimraf` inside `flat-cache`   | `eslint 8 → file-entry-cache` (dev only)                    | rimraf 3 depends on vulnerable glob 7.x    |

The last two are scoped to a single parent package, so nothing else is affected. Both can be dropped after upgrading to ESLint 9+ and a `@nuxtjs/tailwindcss` release that no longer bundles `tailwind-config-viewer` 2.x.

Remove an override once `npm ls <package>` shows the patched version is used without it.

## Upgrading from Nuxt 3

This project was migrated from Nuxt 3 to Nuxt 4. The main change was moving `assets/`, `components/`, `layouts/`, `pages/` and `error.vue` into `app/`. See the [Nuxt 4 upgrade guide](https://nuxt.com/docs/getting-started/upgrade) for the full list of changes.
