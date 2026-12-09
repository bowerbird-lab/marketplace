# Bowerbird Marketplace

The official plugin marketplace web application and registry API for [Bowerbird](https://github.com/bowerbird-lab/bowerbird), built with [TanStack Start](https://tanstack.com/start), React 19, Tailwind CSS v4, and deployed on Cloudflare Workers.

- **Production URLs**:
  - https://bowerbird-marketplace.owocc.dev
  - https://bowerbird-marketplace.owocc.website
  - https://bowerbird-marketplace.owocc.workers.dev
- **Plugin Distribution Repo**: [bowerbird-lab/plugins](https://github.com/bowerbird-lab/plugins)

## Features

- **Plugin Catalog & Search**: Browse featured, built-in, and community plugins by category (`preview`, `metadata`, `resolver`, `action`) or search by keyword, extension, and author.
- **Desktop Integration**: Deep-link actions and update checks for the Bowerbird desktop app.
- **Registry API (`/api/plugins/*`)**: Serves plugin listings, manifest JSONs, release ZIP redirects, JS entry fallbacks, and batch update checks directly from the Worker.
- **i18n & Theme Support**: Multi-language UI and light/dark theme switching.

## Project Structure

```text
.
├── src/
│   ├── components/          # UI components (cards, icons, sidebar, theme/lang)
│   ├── data/plugins.ts      # Built-in & fallback plugin metadata
│   ├── lib/
│   │   ├── server-api.ts    # /api/plugins/* request handler & registry cache
│   │   ├── i18n.ts          # Internationalization helpers
│   │   └── desktop-context.tsx
│   ├── routes/              # TanStack Router file-based routes
│   └── server.ts            # Cloudflare Worker entry (API + TanStack Start SSR)
├── api/                     # Edge API adapter (Vercel-compatible)
├── functions/api/           # Cloudflare Pages Functions adapter
├── public/                  # Static assets
├── wrangler.jsonc           # Cloudflare Workers config & runtime vars
├── vite.config.ts           # Vite + @cloudflare/vite-plugin + TanStack Start
└── .env.example             # Local environment variable template
```

## Local Development

### Prerequisites

- Node.js 22+
- `pnpm` (v10+)

### Setup

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The dev server starts at `http://localhost:3000`.

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start Vite dev server with Cloudflare Workers runtime |
| `pnpm check` | Run TypeScript typechecking (`tsc --noEmit`) |
| `pnpm build` | Build client and SSR Worker bundles into `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm run deploy` | Build and deploy to Cloudflare Workers via Wrangler |
| `pnpm cf-typegen` | Generate Cloudflare Worker binding types |

## Environment Variables

Non-secret runtime variables are configured in `wrangler.jsonc` under `"vars"` for Cloudflare Workers, and in `.env` for local development (see `.env.example`):

| Variable | Description | Default |
| --- | --- | --- |
| `PLUGIN_REPO_INDEX_URL` | URL to `index.min.json` in the plugins distribution repo | `https://raw.githubusercontent.com/bowerbird-lab/plugins/repo/index.min.json` |
| `PLUGIN_RELEASE_BASE_URL` | Base URL for plugin `.zip` release assets | `https://github.com/bowerbird-lab/plugins/releases/download/plugins-latest` |
| `PLUGIN_CACHE_TTL` | In-memory registry cache TTL in seconds | `300` |
| `GITHUB_TOKEN` | *(Optional secret)* GitHub PAT for private repos or higher rate limits | — |

To set `GITHUB_TOKEN` as a Cloudflare Worker secret if needed:

```bash
pnpm exec wrangler secret put GITHUB_TOKEN
```

## API Endpoints

| Endpoint | Method | Description |
| --- | --- | --- |
| `/api/plugins` | `GET` | List all plugins with resolved `manifestUrl` and `downloadUrl` |
| `/api/plugins/check-updates` | `POST` | Batch update check for `{ plugins: [{ id, version }] }` |
| `/api/plugins/:id/manifest.json` | `GET` | Fetch a plugin's manifest JSON |
| `/api/plugins/:id/download` | `GET` | Redirect (`302`) to the plugin's release `.zip` bundle |
| `/api/plugins/:id/index.js` | `GET` | Redirect (`302`) to the plugin's `index.js` entry |

## CI/CD & Deployment

Deployment is handled by **Cloudflare Workers Builds** (Git integration):

- **Build command**: `pnpm check && pnpm run build`
- **Deploy command**: `npx wrangler deploy` (production) / `npx wrangler preview` (previews)
- **Root directory**: `/` (standalone repository)
- **Branch**: `main`

### Manual Deployment

```bash
pnpm run deploy
```
