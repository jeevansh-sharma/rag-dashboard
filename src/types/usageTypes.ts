
export type UsageRange = "7d" | "30d" | "90d" | "all";

export interface UsageSummary {
  totalApiCalls: number;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  successfulCalls: number;
  failedCalls: number;
  estimatedCost: string | null;
}

export interface DailyUsage {
  date: string;
  apiCalls: number;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  cost: string | null;
}

export interface ModelUsage {
  model: string;
  apiCalls: number;
  totalTokens: number;
  cost: string | null;
}

export interface DashboardData {
  summary: UsageSummary;
  dailyUsage: DailyUsage[];
  modelBreakdown: ModelUsage[];
}



export interface UsageHistoryRecord {
  requestId: string;
  conversationId: string | null;
  model: string;
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
  cost: string | null;
  latencyMs: number | null;
  status: "success" | "failed";
  createdAt: string;
}

export interface UsagePagination {
  page: number;
  limit: number;
  totalRecords: number;
  totalPages: number;
}

export interface UsageHistoryData {
  records: UsageHistoryRecord[];
  pagination: UsagePagination;
}
export interface Modelsdata{
  success: boolean;
  data: string[]
}
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
