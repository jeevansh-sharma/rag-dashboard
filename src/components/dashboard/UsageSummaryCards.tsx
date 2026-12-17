import {
  Box,
  Card,
  CardContent,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";

import {
  Token as TokenIcon,
  Api as ApiIcon,
  Payments as PaymentsIcon,
  Memory as MemoryIcon,
} from "@mui/icons-material";
import { UsageSummary } from "../../types/usageTypes";

interface UsageSummaryCardsProps {
  summary?: UsageSummary;
  modelCount?: number;
  loading?: boolean;
}

interface SummaryCardConfig {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
}

export default function UsageSummaryCards({
  summary,
  modelCount = 0,
  loading = false,
}: UsageSummaryCardsProps) {
  const formatNumber = (value: number) =>
    new Intl.NumberFormat("en-IN").format(value);

  const formatCost = (cost: string | null) => {
    if (cost === null) return "$0.000 ";

    const amount = Number(cost);

    if (!Number.isFinite(amount)) return "$0.0000";

    return `$${amount.toFixed(4)}`;
  };

  const cards: SummaryCardConfig[] = [
    {
      title: "Total Tokens",
      value: formatNumber(summary?.totalTokens ?? 0),
      subtitle: `${formatNumber(summary?.promptTokens ?? 0)} prompt · ${formatNumber(summary?.completionTokens ?? 0)} completion`,
      icon: <TokenIcon />,
    },
    {
      title: "API Calls",
      value: formatNumber(summary?.totalApiCalls ?? 0),
      subtitle: `${summary?.successfulCalls ?? 0} successful · ${summary?.failedCalls ?? 0} failed`,
      icon: <ApiIcon />,
    },
    {
      title: "Estimated Cost",
      value: formatCost(summary?.estimatedCost ?? null),
      subtitle: "Based on recorded provider costs",
      icon: <PaymentsIcon />,
    },
    {
      title: "Models Used",
      value: formatNumber(modelCount),
      subtitle: "Distinct models in selected period",
      icon: <MemoryIcon />,
    },
  ];

  return (
    <Grid container spacing={2} sx={{ mt: 4 }}>
      {cards.map((card) => (
        <Grid key={card.title}>
          <Card
            key={card.title}
            elevation={0}
            sx={{
              backgroundColor: "#151D30",
              border: "1px solid #273449",
              borderRadius: 3,
              color: "#F8FAFC",
              transition: "border-color 0.2s, transform 0.2s",
              "&:hover": {
                borderColor: "#635BFF",
                transform: "translateY(-3px)",
              },
              width: "280px",
            }}
          >
            <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ color: "#94A3B8", fontWeight: 500 }}
                >
                  {card.title}
                </Typography>

                <Box
                  sx={{
                    width: 38,
                    height: 38,
                    borderRadius: 2,
                    backgroundColor: "rgba(99, 91, 255, 0.15)",
                    color: "#A5B4FC",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {card.icon}
                </Box>
              </Stack>

              {loading ? (
                <>
                  <Skeleton
                    variant="text"
                    width="65%"
                    height={42}
                    sx={{ bgcolor: "#334155" }}
                  />
                  <Skeleton
                    variant="text"
                    width="90%"
                    sx={{ bgcolor: "#334155" }}
                  />
                </>
              ) : (
                <>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      color: "#F8FAFC",
                      fontSize: { xs: "1.5rem", md: "1.8rem" },
                      mb: 1,
                    }}
                  >
                    {card.value}
                  </Typography>

                  {/* <Typography
                  variant="caption"
                  sx={{ color: "#94A3B8" }}
                >
                  {card.subtitle}
                </Typography> */}
                </>
              )}
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
