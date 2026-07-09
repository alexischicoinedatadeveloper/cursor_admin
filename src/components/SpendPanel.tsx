import type { SpendResponse } from "../api/types";

function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

function usageBarClass(percent: number): string {
  if (percent >= 90) return "danger";
  if (percent >= 70) return "warning";
  return "";
}

interface Props {
  spend: SpendResponse;
}

export function SpendPanel({ spend }: Props) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Spend & Billing</h2>
        <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
          POST /teams/spend
        </span>
      </div>
      <div className="panel-body table-wrap">
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th>Tier</th>
              <th>Spend</th>
              <th>Included</th>
              <th>Quota Used</th>
              <th>Limit</th>
            </tr>
          </thead>
          <tbody>
            {spend.teamMemberSpend.map((member) => (
              <tr key={member.userId}>
                <td>
                  <div>{member.name}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>
                    {member.email}
                  </div>
                </td>
                <td>{member.billingTier.replace("TIER_", "")}</td>
                <td>{formatCents(member.spendCents)}</td>
                <td>{formatCents(member.includedSpendCents)}</td>
                <td style={{ minWidth: 140 }}>
                  <div>{member.totalPercentUsed.toFixed(1)}%</div>
                  <div className="progress-bar">
                    <div
                      className={`progress-fill ${usageBarClass(member.totalPercentUsed)}`}
                      style={{ width: `${Math.min(member.totalPercentUsed, 100)}%` }}
                    />
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: 2 }}>
                    auto {member.autoPercentUsed.toFixed(1)}% · api{" "}
                    {member.apiPercentUsed.toFixed(1)}%
                  </div>
                </td>
                <td>
                  {member.monthlyLimitDollars != null
                    ? `$${member.monthlyLimitDollars}`
                    : member.hardLimitOverrideDollars > 0
                      ? `$${member.hardLimitOverrideDollars} (hard)`
                      : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
