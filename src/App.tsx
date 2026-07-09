import { useMemo, useState } from 'react'
import { fetchTeamMembers, type TeamMember } from './api'
import { sampleTeamMembers } from './sampleData'
import './App.css'

type Source = 'none' | 'sample' | 'api'

function roleClass(role: string): string {
  if (role.includes('owner')) return 'badge badge-owner'
  return 'badge badge-member'
}

function App() {
  const [members, setMembers] = useState<TeamMember[]>([])
  const [source, setSource] = useState<Source>('none')
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = filter.trim().toLowerCase()
    if (!q) return members
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q),
    )
  }, [members, filter])

  const roleCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const m of filtered) counts.set(m.role, (counts.get(m.role) ?? 0) + 1)
    return [...counts.entries()].sort((a, b) => b[1] - a[1])
  }, [filtered])

  async function handleFetchApi() {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchTeamMembers()
      setMembers(data)
      setSource('api')
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }

  function handleLoadSample() {
    setError(null)
    setMembers(sampleTeamMembers)
    setSource('sample')
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Cursor Team Admin</h1>
          <p className="subtitle">
            A local-only page for exploring the Cursor Team API.
          </p>
        </div>
        <div className="actions">
          <button
            className="btn btn-primary"
            onClick={handleFetchApi}
            disabled={loading}
          >
            {loading ? 'Fetching…' : 'Fetch from API'}
          </button>
          <button className="btn" onClick={handleLoadSample} disabled={loading}>
            Load sample data
          </button>
        </div>
      </header>

      {error && (
        <div className="alert" role="alert">
          <strong>Could not reach the Cursor API.</strong> {error}
          <div className="alert-hint">
            Set <code>CURSOR_ADMIN_API_KEY</code> in <code>.env</code> and
            restart the dev server, or use <em>Load sample data</em> to explore
            the UI offline.
          </div>
        </div>
      )}

      <section className="cards">
        <div className="card">
          <span className="card-value">{members.length}</span>
          <span className="card-label">Members</span>
        </div>
        <div className="card">
          <span className="card-value">{filtered.length}</span>
          <span className="card-label">Matching filter</span>
        </div>
        <div className="card">
          <span className="card-value">
            {source === 'api'
              ? 'Live API'
              : source === 'sample'
                ? 'Sample data'
                : '—'}
          </span>
          <span className="card-label">Source</span>
        </div>
      </section>

      {roleCounts.length > 0 && (
        <section className="roles">
          {roleCounts.map(([role, count]) => (
            <span key={role} className={roleClass(role)}>
              {role}: {count}
            </span>
          ))}
        </section>
      )}

      <div className="toolbar">
        <input
          className="search"
          type="search"
          placeholder="Filter by name, email, or role…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          aria-label="Filter members"
        />
      </div>

      {members.length === 0 ? (
        <div className="empty">
          {source === 'none' ? (
            <>
              <p>No team members loaded yet.</p>
              <p className="empty-hint">
                Click <strong>Fetch from API</strong> to load your team from the
                Cursor Team API, or <strong>Load sample data</strong> to
                explore the interface.
              </p>
            </>
          ) : (
            <p>No members in this team.</p>
          )}
        </div>
      ) : (
        <table className="members">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((m) => (
              <tr key={m.email}>
                <td>{m.name}</td>
                <td>{m.email}</td>
                <td>
                  <span className={roleClass(m.role)}>{m.role}</span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={3} className="no-match">
                  No members match “{filter}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App
