# cursor_admin

Explore the Cursor Team API by building a custom admin page.

This project is a local-only TypeScript + React app for experimenting with team admin workflows against the Cursor Team API. It is intended to run on localhost only—not for production deployment.

## Stack

- TypeScript
- React 18
- Vite (dev server + build)
- Vitest + Testing Library (tests)
- ESLint (lint)
- Cursor Team API

## Prerequisites

- Node.js 20+ (developed with Node 22)
- npm 10+

## Setup

```bash
npm install
```

## Local use

```bash
npm run dev
```

Then open http://127.0.0.1:5173 in your browser. The page is served on localhost only—do not expose it beyond your machine.

You can explore the interface immediately with **Load sample data**. To pull your real team, add a Cursor Team API key and use **Fetch from API** (see below).

### Connecting to the Cursor Team API

The dev server proxies browser requests from `/api/*` to `https://api.cursor.com/*`, injecting your admin key as HTTP Basic auth so the key never reaches the browser bundle.

1. Create an admin API key in the Cursor dashboard (Settings → Team → Admin API keys).
2. Copy `.env.example` to `.env` and set `CURSOR_ADMIN_API_KEY`.
3. Restart `npm run dev` (env vars are read at server start).
4. Click **Fetch from API**.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server on http://127.0.0.1:5173 |
| `npm run build` | Type-check and build a production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint over the project |
| `npm run test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |
