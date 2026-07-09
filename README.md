# cursor_admin

Explore the Cursor Team API by building a custom admin page.

This project is a local-only TypeScript + React app for experimenting with team admin workflows against the Cursor Team API. It is intended to run on localhost only—not for production deployment.

## Stack

- TypeScript
- React (Vite)
- Express proxy for the Cursor Admin API
- Cursor Admin API (`https://api.cursor.com`)

## Features

The dashboard pulls live data from several Admin API endpoints:

| Section | Endpoint | Data shown |
|---------|----------|------------|
| Overview stats | Multiple | Member count, billing spend, quota usage, active days, audit event count |
| Team Members | `GET /teams/members` | Name, email, role, status |
| Spend & Billing | `POST /teams/spend` | Per-member spend, included usage, quota %, billing tier |
| Usage (7 days) | `POST /teams/daily-usage-data` | Lines changed, tabs accepted, daily agent/chat request chart |
| Audit Log | `GET /teams/audit-logs` | Recent security and configuration events |

## Local use

1. Create an Admin API key at [cursor.com/dashboard](https://cursor.com/dashboard) (requires `admin:*` scope).

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set your API key:

   ```bash
   export CURSOR_ADMIN_API_KEY=your_key_here
   ```

4. Start the dev server (runs the API proxy on port 3001 and Vite on port 5173):

   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173).

The API key is only used by the local Express proxy—it is never sent to the browser.
