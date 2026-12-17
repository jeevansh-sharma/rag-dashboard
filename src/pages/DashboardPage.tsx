// Assuming dashboardData is the response from getDashboardData()
import { useEffect, useState } from "react";
import UsageSummaryCards from "../components/dashboard/UsageSummaryCards";
import { DashboardData, UsageHistoryRecord, UsagePagination, UsageRange } from "../types/usageTypes";
import { getDashboardData, getModels, getUsageHistory } from "../services/usageService";
import { AppBar, Box, Chip, Stack, Toolbar, Typography } from "@mui/material";
import UsageRangeFilter from "../components/dashboard/UsageRangeFilter";
import TokenUsageChart from "../components/dashboard/TokenUsageChart";
import ModelBreakdown from "../components/dashboard/ModelBreakdown";
import RecentRequests from "../components/dashboard/UsageHistoryTable";

export default function DashboardPage(props: any) {
  const [dashBoardData, setDashboardData] = useState<DashboardData>({
    summary: {
      totalApiCalls: 0,
      promptTokens: 0,
      completionTokens: 0,
      totalTokens: 0,
      successfulCalls: 0,
      failedCalls: 0,
      estimatedCost: null,
    },
    dailyUsage: [],
    modelBreakdown: [],
  });
  const [historyRecords, setHistoryRecords] = useState<UsageHistoryRecord[]>([]);

const [historyPagination, setHistoryPagination] =
  useState<UsagePagination>({
    page: 1,
    limit: 10,
    totalRecords: 0,
    totalPages: 0,
  });
 const fetchHistory = async (page: number) => {
  try {
    setHistoryLoading(true);

    const result = await getUsageHistory(
      page,
      10,
      value
    );

    setHistoryRecords(result.records);
    setHistoryPagination(result.pagination);
  } catch (error) {
    console.error("Failed to fetch usage history:", error);
  } finally {
    setHistoryLoading(false);
  }
};
const [historyLoading, setHistoryLoading] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [value, setValue] = useState<UsageRange>("7d");
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const data = await getDashboardData(value)
        setDashboardData(data);
      } catch (error) {
        console.error("Failed to fetch dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [value, props.user.accessToken]);
  useEffect(() => {
  fetchHistory(1);
}, [value, props.user.accessToken]);
  return (
    <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
      <AppBar
        position="static"
        color="transparent"
        elevation={0}
        sx={{ borderBottom: 1, borderColor: "divider" }}
      >
        <Toolbar sx={{ minHeight: "60px !important" }}>
          <Typography variant="body2" color="text.secondary">
            Workspace / <strong>Dashboard</strong>
          </Typography>
          <Chip
            label="LiteLLM Local"
            color="success"
            variant="outlined"
            size="small"
            sx={{ ml: 1 }}
          />
        </Toolbar>
      </AppBar>
      <Box sx={{ display: "flex", flexDirection: "column", p: 2 }}>
        <Stack sx={{ direction: "row", alignItems: "flex-start" }} spacing={1}>
          <Typography variant="overline" color="primary">
            AI WORKSPACE
          </Typography>
        </Stack>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ mt: "1" }}>
              AI Usage Dashboard Metrics
            </Typography>

            <Typography
              variant="body2"
              sx={{ mt: "0.5", mb: "2" }}
              color="text.secondary"
            >
              Monitor your RAG platform and LiteLLM usage
            </Typography>
          </Box>
          <UsageRangeFilter value={value} onChange={setValue} />
        </Box>
        <UsageSummaryCards
          summary={dashBoardData?.summary}
          modelCount={dashBoardData?.modelBreakdown?.length ?? 0}
          loading={loading}
        />
        <Box
          sx={{
            display: "flex",
            gap: 3,
            mt: 4,
            width: "100%",
            alignItems: "stretch",
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box sx={{ flex: 2, minWidth: 0 }}>
            <TokenUsageChart
              loading={loading}
              data={dashBoardData.dailyUsage}
            />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <ModelBreakdown
              models={dashBoardData.modelBreakdown}
              loading={loading}
            />
          </Box>
        </Box>
        <RecentRequests
  records={historyRecords}
  pagination={historyPagination}
  loading={historyLoading}
  onPageChange={fetchHistory}
/>
      </Box>
    </Box>
  );
}
