export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  isRemoved: boolean;
}

export interface TeamMembersResponse {
  teamMembers: TeamMember[];
}

export interface TeamMemberSpend {
  userId: string;
  spendCents: number;
  includedSpendCents: number;
  fastPremiumRequests: number;
  name: string;
  email: string;
  role: string;
  monthlyLimitDollars: number | null;
  hardLimitOverrideDollars: number;
  billingTier: string;
  autoPercentUsed: number;
  apiPercentUsed: number;
  totalPercentUsed: number;
}

export interface SpendResponse {
  teamMemberSpend: TeamMemberSpend[];
  subscriptionCycleStart: number;
  totalMembers: number;
  totalPages: number;
  limitedUsersCount: number;
  maxUserSpendCents: number;
}

export interface DailyUsageRecord {
  userId: string;
  day: string;
  date: number;
  email: string;
  isActive: boolean;
  totalLinesAdded: number;
  totalLinesDeleted: number;
  acceptedLinesAdded: number;
  acceptedLinesDeleted: number;
  totalApplies: number;
  totalAccepts: number;
  totalRejects: number;
  totalTabsShown: number;
  totalTabsAccepted: number;
  composerRequests: number;
  chatRequests: number;
  agentRequests: number;
  cmdkUsages: number;
  subscriptionIncludedReqs: number;
  apiKeyReqs: number;
  usageBasedReqs: number;
  bugbotUsages: number;
  mostUsedModel: string;
  applyMostUsedExtension: string;
  tabMostUsedExtension: string;
  clientVersion?: string;
}

export interface DailyUsageResponse {
  data: DailyUsageRecord[];
  period: { startDate: number; endDate: number };
}

export interface AuditLogEvent {
  event_id: string;
  timestamp: string;
  ip_address: string;
  user_email: string;
  event_type: string;
  event_data: Record<string, unknown>;
}

export interface AuditLogsResponse {
  events: AuditLogEvent[];
  pagination: {
    page: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error ?? response.statusText);
  }
  return data as T;
}

export const api = {
  getMembers: () => apiFetch<TeamMembersResponse>("/api/members"),
  getSpend: () =>
    apiFetch<SpendResponse>("/api/spend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }),
  getDailyUsage: () =>
    apiFetch<DailyUsageResponse>("/api/daily-usage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    }),
  getAuditLogs: () => apiFetch<AuditLogsResponse>("/api/audit-logs"),
};
