export type TeamMember = {
  id: number;
  name: string;
  email: string;
  role: string;
  isRemoved: boolean;
};

export type AccountMe = {
  apiKeyName?: string;
  userId?: number;
  userEmail?: string;
  userFirstName?: string;
  userLastName?: string;
};

export async function fetchMembers(): Promise<TeamMember[]> {
  const response = await fetch("/api/members");
  const data = (await response.json()) as {
    members?: TeamMember[];
    error?: string;
  };

  if (!response.ok) {
    throw new Error(data.error ?? `Failed to load members (${response.status})`);
  }

  return data.members ?? [];
}

export async function fetchMe(): Promise<AccountMe | null> {
  const response = await fetch("/api/me");
  const data = (await response.json()) as { me?: AccountMe; error?: string };

  if (!response.ok) {
    throw new Error(data.error ?? `Failed to load account (${response.status})`);
  }

  return data.me ?? null;
}
