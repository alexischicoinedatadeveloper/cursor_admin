import { useEffect, useState } from "react";
import { fetchMe, fetchMembers, type AccountMe, type TeamMember } from "./api";
import "./App.css";

function App() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [me, setMe] = useState<AccountMe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const [memberList, account] = await Promise.all([
          fetchMembers(),
          fetchMe().catch(() => null),
        ]);

        if (cancelled) return;
        setMembers(memberList);
        setMe(account);
      } catch (err) {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Failed to load users");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const activeMembers = members.filter((member) => !member.isRemoved);
  const accountLabel = me
    ? [me.userFirstName, me.userLastName].filter(Boolean).join(" ") ||
      me.userEmail ||
      me.apiKeyName ||
      "Authenticated"
    : null;

  return (
    <div className="page">
      <header className="header">
        <p className="brand">cursor_admin</p>
        <h1>Team users</h1>
        <p className="lede">
          Localhost admin view of members from the Cursor Admin API
          (<code>CURSOR_ADMIN_API_KEY</code>), with account context from{" "}
          <code>@cursor/sdk</code>.
        </p>
        {accountLabel ? (
          <p className="account">Signed in as {accountLabel}</p>
        ) : null}
      </header>

      <main className="panel">
        {loading ? <p className="status">Loading users…</p> : null}
        {error ? <p className="error">{error}</p> : null}

        {!loading && !error ? (
          <>
            <div className="meta">
              <span>
                {activeMembers.length} active
                {members.length !== activeMembers.length
                  ? ` · ${members.length} total`
                  : ""}
              </span>
            </div>

            {activeMembers.length === 0 ? (
              <p className="status">No team members returned.</p>
            ) : (
              <table className="users">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Email</th>
                    <th scope="col">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {activeMembers.map((member) => (
                    <tr key={member.id}>
                      <td>{member.name || "—"}</td>
                      <td>{member.email}</td>
                      <td>
                        <span className="role">{member.role}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        ) : null}
      </main>
    </div>
  );
}

export default App;
