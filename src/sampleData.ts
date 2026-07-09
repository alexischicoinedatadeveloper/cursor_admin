import type { TeamMember } from './api'

/**
 * Representative team-member data used for local exploration and demos when a
 * real CURSOR_ADMIN_API_KEY is not configured. Shape matches the Cursor Team
 * API `GET /teams/members` response.
 */
export const sampleTeamMembers: TeamMember[] = [
  { name: 'Ada Lovelace', email: 'ada@example.com', role: 'owner' },
  { name: 'Alan Turing', email: 'alan@example.com', role: 'member' },
  { name: 'Grace Hopper', email: 'grace@example.com', role: 'member' },
  { name: 'Katherine Johnson', email: 'katherine@example.com', role: 'member' },
  { name: 'Linus Torvalds', email: 'linus@example.com', role: 'free-owner' },
]
