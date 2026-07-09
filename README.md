# cursor_admin

Explore the Cursor Team Admin API and TypeScript SDK by building a custom admin page.

This project is a local-only TypeScript + React (Vite) app for experimenting with team admin workflows. It is intended to run on localhost only—not for production deployment.

## Stack

- TypeScript
- React + Vite
- [`@cursor/sdk`](https://cursor.com/docs/sdk/typescript) for account context (`Cursor.me`)
- [Cursor Admin API](https://cursor.com/docs/account/teams/admin-api) for team member listing (`GET /teams/members`)

> Listing team users requires the **Admin API**. `@cursor/sdk` does not expose member management yet (and Team Admin keys are not supported by the SDK agent APIs). This app keeps your key on the Vite server and proxies Admin API calls locally.

## Setup

1. Copy the env template and fill in both keys:

```bash
cp .env.example .env
```

- `CURSOR_API_KEY` — user/service key for `@cursor/sdk`
- `CURSOR_ADMIN_API_KEY` — Team Admin key for listing members

2. Install and run on localhost:

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). The UI lists team users from `/api/members`.

## Local use

Run the admin page on your machine only. Do not expose it beyond localhost. Never commit `.env`.
