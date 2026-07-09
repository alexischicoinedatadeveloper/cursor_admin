import type {
  AuditLogsResponse,
  DailyUsageResponse,
  SpendResponse,
  TeamMember,
} from "../api/types";

function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

function formatDate(epochMs: number): string {
  return new Date(epochMs).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface Props {
  members: TeamMember[];
  spend: SpendResponse;
  usage: DailyUsageResponse;
  auditLogs: AuditLogsResponse;
}

export function StatsOverview({ members, spend, usage, auditLogs }: Props) {
  const totalSpendCents = spend.teamMemberSpend.reduce((sum, m) => sum + m.spendCents, 0);
  const totalIncludedCents = spend.teamMemberSpend.reduce(
    (sum, m) => sum + m.includedSpendCents,
    0,
  );
  const avgUsagePercent =
    spend.teamMemberSpend.length > 0
      ? spend.teamMemberSpend.reduce((sum, m) => sum + m.totalPercentUsed, 0) /
        spend.teamMemberSpend.length
      : 0;

  const activeDays = new Set(
    usage.data.filter((d) => d.isActive).map((d) => d.day),
  ).size;

  const totalAgentRequests = usage.data.reduce((sum, d) => sum + d.agentRequests, 0);
  const totalChatRequests = usage.data.reduce((sum, d) => sum + d.chatRequests, 0);

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-label">Team Members</div>
        <div className="stat-value">{members.length}</div>
        <div className="stat-sub">
          {members.filter((m) => m.role === "owner").length} owner
          {members.filter((m) => m.role === "owner").length !== 1 ? "s" : ""}
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Billing Cycle Spend</div>
        <div className="stat-value">{formatCents(totalSpendCents)}</div>
        <div className="stat-sub">
          {formatCents(totalIncludedCents)} included usage
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Avg Quota Used</div>
        <div className="stat-value">{avgUsagePercent.toFixed(1)}%</div>
        <div className="stat-sub">
          Cycle started {formatDate(spend.subscriptionCycleStart)}
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Active Days (7d)</div>
        <div className="stat-value">{activeDays}</div>
        <div className="stat-sub">
          {totalAgentRequests} agent · {totalChatRequests} chat requests
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Audit Events (7d)</div>
        <div className="stat-value">{auditLogs.pagination.totalCount}</div>
        <div className="stat-sub">Security & config changes</div>
      </div>
    </div>
  );
}
