# ModelBridge

Unified API gateway for multiple LLMs. Access GPT, Claude, Gemini, and more through a single API.

## Screenshots

### User Dashboard

![Landing](apps/assets/landing.png)

![API Keys](apps/assets/api-keys.png)

![Docs](apps/assets/docs.png)

### Admin Panel

![Admin Dashboard](apps/assets/admin-dashboard.png)

![Admin Providers](apps/assets/admin-providers.png)

## Structure

**Apps**

- `primary-backend` - Main API server (auth, keys, credits, model routing)
- `api-backend` - LLM proxy that forwards requests to providers
- `admin-backend` - Admin API (providers, models, mappings management)
- `dashboard-frontend` - User dashboard (API keys, credits, docs)
- `admin-frontend` - Admin panel (providers, models, mappings)

**Packages**

- `db` - Prisma database client
- `dev-sdk` - ModelBridge SDK
- `ui` - Shared React components
- `eslint-config` / `typescript-config` - Shared configs

## Getting Started

```sh
bun install
bun run dev
```

Run a specific app:

```sh
bun run dev --filter=primary-backend
```

## Build

```sh
bun run build
```
