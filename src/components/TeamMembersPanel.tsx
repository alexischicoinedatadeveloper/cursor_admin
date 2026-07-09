import type { TeamMember } from "../api/types";

interface Props {
  members: TeamMember[];
}

export function TeamMembersPanel({ members }: Props) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Team Members</h2>
        <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>
          GET /teams/members
        </span>
      </div>
      <div className="panel-body table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td>{member.name || "—"}</td>
                <td>{member.email}</td>
                <td>
                  <span
                    className={`badge badge-${member.role === "owner" ? "owner" : "member"}`}
                  >
                    {member.role}
                  </span>
                </td>
                <td>
                  {member.isRemoved ? (
                    <span className="badge badge-inactive">removed</span>
                  ) : (
                    <span className="badge badge-active">active</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
