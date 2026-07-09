import type { AuditLogsResponse } from "../api/types";

function formatEventType(type: string): string {
  return type.replace(/_/g, " ");
}

function summarizeEventData(data: Record<string, unknown>): string {
  const parts: string[] = [];
  if (data.action) parts.push(String(data.action));
  if (data.setting_name) parts.push(String(data.setting_name));
  if (data.new_value) parts.push(String(data.new_value));
  if (data.role) parts.push(`role: ${data.role}`);
  if (data.repos_updated) parts.push(`${data.repos_updated} repos`);
  if (parts.length === 0) {
    const keys = Object.keys(data).slice(0, 3);
    return keys.map((k) => `${k}: ${String(data[k])}`).join(" · ");
  }
  return parts.join(" · ");
}

interface Props {
  auditLogs: AuditLogsResponse;
}

export function AuditLogsPanel({ auditLogs }: Props) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Audit Log</h2>
        <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
          GET /teams/audit-logs · {auditLogs.pagination.totalCount} events
        </span>
      </div>
      <div className="panel-body">
        <div className="audit-list">
          {auditLogs.events.map((event) => (
            <div className="audit-item" key={event.event_id}>
              <div className="audit-type">{formatEventType(event.event_type)}</div>
              <div className="audit-time">
                {new Date(event.timestamp).toLocaleString()}
              </div>
              <div className="audit-meta">
                {event.user_email} · {event.ip_address}
              </div>
              <div className="audit-detail">
                {summarizeEventData(event.event_data)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
