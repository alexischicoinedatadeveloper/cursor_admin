import { useCallback, useEffect, useState } from "react";
import {
  api,
  AuditLogsResponse,
  DailyUsageResponse,
  SpendResponse,
  TeamMembersResponse,
} from "./api/types";
import { AuditLogsPanel } from "./components/AuditLogsPanel";
import { SpendPanel } from "./components/SpendPanel";
import { StatsOverview } from "./components/StatsOverview";
import { TeamMembersPanel } from "./components/TeamMembersPanel";
import { UsagePanel } from "./components/UsagePanel";

interface DashboardData {
  members: TeamMembersResponse;
  spend: SpendResponse;
  usage: DailyUsageResponse;
  auditLogs: AuditLogsResponse;
}

export default function App() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [members, spend, usage, auditLogs] = await Promise.all([
        api.getMembers(),
        api.getSpend(),
        api.getDailyUsage(),
        api.getAuditLogs(),
      ]);
      setData({ members, spend, usage, auditLogs });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading && !data) {
    return <div className="loading">Loading team data from Cursor API…</div>;
  }

  if (error && !data) {
    return (
      <div className="error">
        <p>{error}</p>
        <button className="refresh-btn" onClick={load} style={{ marginTop: "1rem" }}>
          Retry
        </button>
      </div>
    );
  }

  if (!data) return null;

  const activeMembers = data.members.teamMembers.filter((m) => !m.isRemoved);

  return (
    <div className="app">
      <header className="header">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h1>Cursor Team Admin</h1>
            <p>Live data from the Cursor Admin API — members, spend, usage, and audit activity.</p>
          </div>
          <button className="refresh-btn" onClick={load} disabled={loading}>
            {loading ? "Refreshing…" : "Refresh"}
          </button>
        </div>
        {error && (
          <div className="error" style={{ marginTop: "1rem", padding: "0.75rem 1rem", textAlign: "left" }}>
            <p>Refresh failed: {error}</p>
          </div>
        )}
      </header>

      <StatsOverview
        members={activeMembers}
        spend={data.spend}
        usage={data.usage}
        auditLogs={data.auditLogs}
      />

      <TeamMembersPanel members={data.members.teamMembers} />
      <SpendPanel spend={data.spend} />
      <UsagePanel usage={data.usage} />
      <AuditLogsPanel auditLogs={data.auditLogs} />
    </div>
  );
}
