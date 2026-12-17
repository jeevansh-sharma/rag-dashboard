
import {
  Box,
  Card,
  CardContent,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import type { DailyUsage } from "../../types/usageTypes";

interface TokenUsageChartProps {
  data: DailyUsage[];
  loading?: boolean;
}

export default function TokenUsageChart({
  data,
  loading = false,
}: TokenUsageChartProps) {

  const chartData = data.map((item) => ({
    ...item,
    date: new Date(item.date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    }),
  }));

  return (
    <Card
      elevation={0}
      sx={{
        backgroundColor: "#151D30",
        border: "1px solid #273449",
        borderRadius: 3,
        color: "#F8FAFC",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack
          sx={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
            width: "530px"
          }}
        >
          <Box>
            <Typography variant="h6" sx={{fontWeight: "700"}}>
              Token Consumption
            </Typography>

            <Typography variant="body2" sx={{ color: "#94A3B8" }}>
              Daily prompt and completion tokens
            </Typography>
          </Box>
        </Stack>

        {loading ? (
          <Skeleton
            variant="rounded"
            height={300}
            sx={{ bgcolor: "#273449" }}
          />
        ) : data.length === 0 ? (
          <Box
            sx={{height: 300,display: "flex", alignItems: "center",justifyContent:"center"}}
          
          >
            <Typography color="#94A3B8">
              No usage data available for this period.
            </Typography>
          </Box>
        ) : (
          <Box sx={{ width: "100%", height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 10,
                  left: 0,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  stroke="#334155"
                  strokeDasharray="3 3"
                  vertical={false}
                />

                <XAxis
                  dataKey="date"
                  stroke="#94A3B8"
                  tick={{ fill: "#94A3B8", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  stroke="#94A3B8"
                  tick={{ fill: "#94A3B8", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) =>
                    new Intl.NumberFormat("en-IN", {
                      notation: "compact",
                    }).format(value)
                  }
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1E293B",
                    border: "1px solid #334155",
                    borderRadius: 8,
                    color: "#F8FAFC",
                  }}
                  formatter={(value, name) => [
                    Number(value).toLocaleString("en-IN"),
                    name === "promptTokens"
                      ? "Prompt Tokens"
                      : "Completion Tokens",
                  ]}
                />

                <Legend
                  formatter={(value) =>
                    value === "promptTokens"
                      ? "Prompt Tokens"
                      : "Completion Tokens"
                  }
                />

                <Bar
                  dataKey="promptTokens"
                  stackId="tokens"
                  fill="#635BFF"
                  radius={[0, 0, 0, 0]}
                />

                <Bar
                  dataKey="completionTokens"
                  stackId="tokens"
                  fill="#22C55E"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
