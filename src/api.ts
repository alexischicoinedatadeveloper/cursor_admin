export type TeamRole = 'owner' | 'member' | 'free-owner' | string

export interface TeamMember {
  name: string
  email: string
  role: TeamRole
}

interface TeamMemberRecord extends TeamMember {
  isRemoved?: boolean
}

interface TeamMembersResponse {
  teamMembers?: TeamMemberRecord[]
}

/**
 * Fetch team members from the Cursor Team API.
 *
 * Requests go to `/api/teams/members`, which the Vite dev server proxies to
 * https://api.cursor.com/teams/members with HTTP Basic auth injected from the
 * CURSOR_ADMIN_API_KEY env var (see vite.config.ts). This keeps the admin key
 * on the local dev server and out of the browser bundle.
 */
export async function fetchTeamMembers(
  signal?: AbortSignal,
): Promise<TeamMember[]> {
  const res = await fetch('/api/teams/members', {
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!res.ok) {
    let detail = ''
    try {
      detail = await res.text()
    } catch {
      // ignore body read failures
    }
    throw new Error(
      `Cursor API request failed: ${res.status} ${res.statusText}` +
        (detail ? ` — ${detail.slice(0, 200)}` : ''),
    )
  }

  const data = (await res.json()) as TeamMembersResponse
  return (data.teamMembers ?? []).filter((m) => !m.isRemoved)
}
