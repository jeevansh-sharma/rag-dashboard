
import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  Skeleton,
} from "@mui/material";
import { ModelUsage } from "../../types/usageTypes";

interface ModelBreakdownProps {
  models: ModelUsage[];
  loading?: boolean;
}

const ModelBreakdown = ({
  models,
  loading = false,
}: ModelBreakdownProps) => {
  const totalTokens = models.reduce(
    (sum, model) => sum + model?.totalTokens,
    0
  );

  return (
    <Card
      sx={{
        height: "100%",
        bgcolor: "#151D30",
        border: "1px solid #273449",
        borderRadius: 3,
        color: "#F8FAFC",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Model Usage
        </Typography>

        <Typography variant="body2" sx={{ color: "#94A3B8", mb: 3 }}>
          Token consumption by model
        </Typography>

        {loading ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {[1, 2, 3].map((item) => (
              <Skeleton
                key={item}
                variant="rounded"
                height={35}
                sx={{ bgcolor: "#273449" }}
              />
            ))}
          </Box>
        ) : models.length === 0 ? (
          <Typography
            variant="body2"
            sx={{ color: "#94A3B8", py: 4, textAlign: "center" }}
          >
            No model usage available
          </Typography>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {models.map((model, index) => {
              const percentage =
                totalTokens > 0
                  ? (model.totalTokens / totalTokens) * 100
                  : 0;

              return (
                <Box key={model.model}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 1,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 600, overflowWrap: "anywhere" }}
                    >
                      {model.model}
                    </Typography>

                    <Typography
                      variant="caption"
                      sx={{ color: "#94A3B8", ml: 2, whiteSpace: "nowrap" }}
                    >
                      {model.totalTokens.toLocaleString()} tokens
                    </Typography>
                  </Box>

                  <LinearProgress
                    variant="determinate"
                    value={percentage}
                    sx={{
                      height: 8,
                      borderRadius: 5,
                      bgcolor: "#273449",
                      "& .MuiLinearProgress-bar": {
                        borderRadius: 5,
                        bgcolor: ["#635BFF", "#22C55E", "#F59E0B"][
                          index % 3
                        ],
                      },
                    }}
                  />
                </Box>
              );
            })}
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default ModelBreakdown;
