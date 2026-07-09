import type { Plugin } from "vite";
import { config as loadEnv } from "dotenv";
import { Cursor } from "@cursor/sdk";

loadEnv();

type TeamMember = {
  id: number;
  name: string;
  email: string;
  role: string;
  isRemoved: boolean;
};

type MembersResponse = {
  teamMembers?: TeamMember[];
};

function getEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

async function fetchTeamMembers(apiKey: string): Promise<TeamMember[]> {
  const auth = Buffer.from(`${apiKey}:`).toString("base64");
  const response = await fetch("https://api.cursor.com/teams/members", {
    headers: {
      Authorization: `Basic ${auth}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `Admin API ${response.status}: ${body || response.statusText}`,
    );
  }

  const data = (await response.json()) as MembersResponse;
  return data.teamMembers ?? [];
}

/**
 * Local-only Vite middleware that keeps API keys on the server.
 * - CURSOR_API_KEY: user/service key for @cursor/sdk (e.g. Cursor.me)
 * - CURSOR_ADMIN_API_KEY: Team Admin key for Admin API member listing
 */
export function cursorAdminApiPlugin(): Plugin {
  return {
    name: "cursor-admin-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith("/api/")) {
          next();
          return;
        }

        res.setHeader("Content-Type", "application/json");

        try {
          if (req.url === "/api/me" || req.url.startsWith("/api/me?")) {
            const apiKey = getEnv("CURSOR_API_KEY");
            if (!apiKey) {
              res.statusCode = 500;
              res.end(
                JSON.stringify({
                  error:
                    "Missing CURSOR_API_KEY. Add your user API key to .env.",
                }),
              );
              return;
            }

            const me = await Cursor.me({ apiKey });
            res.statusCode = 200;
            res.end(JSON.stringify({ me }));
            return;
          }

          if (
            req.url === "/api/members" ||
            req.url.startsWith("/api/members?")
          ) {
            const adminKey = getEnv("CURSOR_ADMIN_API_KEY");
            if (!adminKey) {
              res.statusCode = 500;
              res.end(
                JSON.stringify({
                  error:
                    "Missing CURSOR_ADMIN_API_KEY. Add your Team Admin API key to .env.",
                }),
              );
              return;
            }

            const members = await fetchTeamMembers(adminKey);
            res.statusCode = 200;
            res.end(JSON.stringify({ members }));
            return;
          }

          res.statusCode = 404;
          res.end(JSON.stringify({ error: "Not found" }));
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "Unknown server error";
          res.statusCode = 502;
          res.end(JSON.stringify({ error: message }));
        }
      });
    },
  };
}
