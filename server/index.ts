import "dotenv/config";
import cors from "cors";
import express from "express";

const API_BASE = "https://api.cursor.com";
const PORT = 3001;

const apiKey = process.env.CURSOR_ADMIN_API_KEY ?? process.env.CURSOR_API_KEY;

if (!apiKey) {
  console.error("Set CURSOR_ADMIN_API_KEY or CURSOR_API_KEY to run the proxy.");
  process.exit(1);
}

const authHeader = `Basic ${Buffer.from(`${apiKey}:`).toString("base64")}`;

async function cursorFetch(path: string, init?: RequestInit) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: authHeader,
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const text = await response.text();
  let body: unknown = null;
  if (text) {
    try {
      body = JSON.parse(text);
    } catch {
      body = { raw: text };
    }
  }

  if (!response.ok) {
    const message =
      typeof body === "object" && body !== null && "message" in body
        ? String((body as { message: unknown }).message)
        : response.statusText;
    throw new Error(`${response.status}: ${message}`);
  }

  return body;
}

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/members", async (_req, res) => {
  try {
    const data = await cursorFetch("/teams/members");
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.post("/api/spend", async (_req, res) => {
  try {
    const pageSize = 100;
    let page = 1;
    let totalPages = 1;
    const teamMemberSpend: unknown[] = [];
    let firstPage: Record<string, unknown> | null = null;

    while (page <= totalPages) {
      const data = (await cursorFetch("/teams/spend", {
        method: "POST",
        body: JSON.stringify({ page, pageSize }),
      })) as Record<string, unknown> & {
        teamMemberSpend: unknown[];
        totalPages: number;
      };

      if (page === 1) firstPage = data;
      teamMemberSpend.push(...data.teamMemberSpend);
      totalPages = data.totalPages;
      page++;
    }

    res.json({ ...firstPage, teamMemberSpend });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.post("/api/daily-usage", async (req, res) => {
  try {
    const endDate = Date.now();
    const startDate = endDate - 7 * 24 * 60 * 60 * 1000;
    const pageSize = req.body.pageSize ?? 100;
    let page = 1;
    let totalPages = 1;
    const data: unknown[] = [];
    let period: { startDate: number; endDate: number } | undefined;

    while (page <= totalPages) {
      const response = (await cursorFetch("/teams/daily-usage-data", {
        method: "POST",
        body: JSON.stringify({
          startDate: req.body.startDate ?? startDate,
          endDate: req.body.endDate ?? endDate,
          page,
          pageSize,
        }),
      })) as {
        data: unknown[];
        period: { startDate: number; endDate: number };
        pagination?: { totalPages: number };
      };

      data.push(...response.data);
      period = response.period;
      totalPages = response.pagination?.totalPages ?? 1;
      page++;
    }

    res.json({ data, period });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.get("/api/audit-logs", async (req, res) => {
  try {
    const params = new URLSearchParams({
      startTime: String(req.query.startTime ?? "7d"),
      endTime: String(req.query.endTime ?? "now"),
      pageSize: String(req.query.pageSize ?? "25"),
    });
    const data = await cursorFetch(`/teams/audit-logs?${params}`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

app.listen(PORT, () => {
  console.log(`Cursor Admin API proxy listening on http://localhost:${PORT}`);
});
