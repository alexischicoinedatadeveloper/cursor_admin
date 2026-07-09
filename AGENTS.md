# AGENTS.md

Guidance for AI agents working in this repository.

## Project

`cursor_admin` explores Cursor admin workflows with a local TypeScript + React app.

- Stack: TypeScript, React, Vite, `@cursor/sdk`
- Runtime: localhost only — do not design for production deployment or public exposure
- Goal: experiment with team admin workflows using the Cursor TypeScript SDK and Admin API

## API notes

- Use `@cursor/sdk` with `CURSOR_API_KEY` for SDK-supported surfaces (for example `Cursor.me`, agents, models).
- Team member listing uses `CURSOR_ADMIN_API_KEY` against the Admin API (`GET https://api.cursor.com/teams/members`) with Basic auth (`API_KEY:`). Keep keys server-side via the Vite middleware in `vite.admin-api.ts`.
- Team Admin API keys are required for member listing. The SDK docs note that Team Admin keys are not yet supported for agent runs.

## Working agreements

- Prefer TypeScript and React for app code
- Keep the admin page local-only; do not add hosting, auth for remote users, or production deployment paths unless explicitly requested
- Never commit `.env` or API keys; keep `.env.example` as the template
- Prefer small, focused changes that match the experimental nature of the project
- Update the README when setup, stack, or local-run instructions change
