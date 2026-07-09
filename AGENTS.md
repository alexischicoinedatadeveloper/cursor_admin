# AGENTS.md

Guidance for AI agents working in this repository.

## Project

`cursor_admin` explores the Cursor Team API by building a custom admin page.

- Stack: TypeScript and React
- Runtime: localhost only — do not design for production deployment or public exposure
- Goal: experiment with team admin workflows against the Cursor Team API

## Working agreements

- Prefer TypeScript and React for app code
- Keep the admin page local-only; do not add hosting, auth for remote users, or production deployment paths unless explicitly requested
- Prefer small, focused changes that match the experimental nature of the project
- Update the README when setup, stack, or local-run instructions change

## Cursor Cloud specific instructions

- App is a Vite + React + TypeScript single-page app at the repo root. Standard scripts live in `package.json` (`dev`, `build`, `lint`, `test`); see the README for details.
- Dev server: `npm run dev` binds to `127.0.0.1:5173` (localhost-only, by design). Env vars (e.g. `CURSOR_ADMIN_API_KEY`) are read once at server start, so restart `npm run dev` after editing `.env`.
- Live Cursor Team API calls require a real admin key. Without it, **Fetch from API** returns an error by design; use **Load sample data** to exercise the UI end-to-end offline. `CURSOR_ADMIN_API_KEY` is the only secret needed for live data.
- The `/api/*` → `https://api.cursor.com/*` proxy (with Basic auth injection) is defined in `vite.config.ts`; it only exists under the dev/preview server, not in a statically served `dist/`.
