import type { DailyUsageResponse } from "../api/types";

interface Props {
  usage: DailyUsageResponse;
}

interface DayAggregate {
  day: string;
  agentRequests: number;
  chatRequests: number;
  composerRequests: number;
  isActive: boolean;
}

function aggregateByDay(data: DailyUsageResponse["data"]): DayAggregate[] {
  const byDay = new Map<string, DayAggregate>();

  for (const record of data) {
    const existing = byDay.get(record.day) ?? {
      day: record.day,
      agentRequests: 0,
      chatRequests: 0,
      composerRequests: 0,
      isActive: false,
    };
    existing.agentRequests += record.agentRequests;
    existing.chatRequests += record.chatRequests;
    existing.composerRequests += record.composerRequests;
    existing.isActive = existing.isActive || record.isActive;
    byDay.set(record.day, existing);
  }

  return Array.from(byDay.values()).sort((a, b) => a.day.localeCompare(b.day));
}

function formatDayLabel(day: string): string {
  const date = new Date(day + "T12:00:00");
  return date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
}

export function UsagePanel({ usage }: Props) {
  const days = aggregateByDay(usage.data);
  const maxRequests = Math.max(
    1,
    ...days.map((d) => d.agentRequests + d.chatRequests + d.composerRequests),
  );

  const totals = usage.data.reduce(
    (acc, d) => ({
      linesAdded: acc.linesAdded + d.totalLinesAdded,
      linesDeleted: acc.linesDeleted + d.totalLinesDeleted,
      tabsAccepted: acc.tabsAccepted + d.totalTabsAccepted,
      bugbot: acc.bugbot + d.bugbotUsages,
    }),
    { linesAdded: 0, linesDeleted: 0, tabsAccepted: 0, bugbot: 0 },
  );

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Usage (Last 7 Days)</h2>
        <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
          POST /teams/daily-usage-data
        </span>
      </div>
      <div className="panel-body">
        <div className="stats-grid" style={{ marginBottom: "1.25rem" }}>
          <div className="stat-card">
            <div className="stat-label">Lines Added</div>
            <div className="stat-value">{totals.linesAdded.toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Lines Deleted</div>
            <div className="stat-value">{totals.linesDeleted.toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Tabs Accepted</div>
            <div className="stat-value">{totals.tabsAccepted.toLocaleString()}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Bugbot Usages</div>
            <div className="stat-value">{totals.bugbot}</div>
          </div>
        </div>

        <div className="legend">
          <span className="agent">Agent requests</span>
          <span className="chat">Chat requests</span>
        </div>

        <div className="usage-chart">
          {days.map((day) => {
            const agentH = (day.agentRequests / maxRequests) * 100;
            const chatH = (day.chatRequests / maxRequests) * 100;

            return (
              <div className="usage-bar-group" key={day.day}>
                <div style={{ display: "flex", alignItems: "flex-end", height: 100, gap: 2 }}>
                  <div
                    className="usage-bar"
                    style={{ height: `${Math.max(agentH, day.isActive ? 4 : 2)}%` }}
                    title={`Agent: ${day.agentRequests}`}
                  />
                  <div
                    className="usage-bar secondary"
                    style={{ height: `${Math.max(chatH, 2)}%` }}
                    title={`Chat: ${day.chatRequests}`}
                  />
                </div>
                <div className="usage-label">{formatDayLabel(day.day)}</div>
                <div className="usage-label" style={{ opacity: day.isActive ? 1 : 0.5 }}>
                  {day.agentRequests + day.chatRequests + day.composerRequests || "—"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
