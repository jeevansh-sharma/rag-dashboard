import { ApiResponse, DashboardData, Modelsdata, UsageHistoryData, UsageRange } from "../types/usageTypes";
import { apiRequest } from "./apiClient";

const API_BASE_URL =  "http://localhost:3000";
export async function usageFetch<T>(endpoint: string):Promise<T> {
    const response = await apiRequest(`${API_BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });
  const result = await response.json() as ApiResponse<T>;
  if(!response.ok || !result.success){
    throw new Error(result.message || "failed to fetch the data")
  }
  return result.data
}
export async function getDashboardData(range: UsageRange = "7d"){
    return usageFetch<DashboardData>(
        `/middleware/v1/usage/api/dashboard?range=${range}`
    )

}
export async function getModels(){
    return usageFetch<Modelsdata>(
        `/middleware/v1/usage/api/models`
    )
}
export async function getUsageHistory(
  page = 1,
  limit = 10,
  range: UsageRange = "7d"
): Promise<UsageHistoryData> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    range,
  });

  return usageFetch<UsageHistoryData>(
    `/middleware/v1/usage/api/history?${params.toString()}`,
  );
}