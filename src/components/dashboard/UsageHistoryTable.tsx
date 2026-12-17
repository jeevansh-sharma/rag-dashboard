
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  Skeleton,
} from "@mui/material";

import {
  UsageHistoryRecord,
  UsagePagination,
} from "../../types/usageTypes";

interface RecentRequestsProps {
  records: UsageHistoryRecord[];
  pagination: UsagePagination;
  loading?: boolean;
  onPageChange: (page: number) => void;
}

const formatCost = (cost: string | null) => {
  if (cost === null) return "Unavailable";
  return `$${Number(cost).toFixed(4)}`;
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleString();
};

const RecentRequests = ({
  records,
  pagination,
  loading = false,
  onPageChange,
}: RecentRequestsProps) => {
  return (
    <Card
      sx={{
        mt: 4,
        bgcolor: "#151D30",
        border: "1px solid #273449",
        borderRadius: 3,
        color: "#F8FAFC",
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Recent API Requests
          </Typography>

          <Typography variant="body2" sx={{ color: "#94A3B8", mt: 0.5 }}>
            Track your latest API activity
          </Typography>
        </Box>

        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 850 }}>
            <TableHead>
              <TableRow>
                {[
                  "Model",
                  "Status",
                  "Prompt Tokens",
                  "Completion Tokens",
                  "Total Tokens",
                  "Latency",
                  "Cost",
                  "Date",
                ].map((heading) => (
                  <TableCell
                    key={heading}
                    sx={{
                      color: "#94A3B8",
                      borderColor: "#273449",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {heading}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, index) => (
                  <TableRow key={index}>
                    {Array.from({ length: 8 }).map((_, cellIndex) => (
                      <TableCell key={cellIndex} sx={{ borderColor: "#273449" }}>
                        <Skeleton sx={{ bgcolor: "#273449" }} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : records.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    align="center"
                    sx={{ py: 5, color: "#94A3B8", borderColor: "#273449" }}
                  >
                    No API requests found for this period.
                  </TableCell>
                </TableRow>
              ) : (
                records.map((record) => (
                  <TableRow
                    key={record.requestId}
                    hover
                    sx={{
                      "&:hover": {
                        bgcolor: "#1E293B !important",
                      },
                    }}
                  >
                    <TableCell sx={{ color: "#F8FAFC", borderColor: "#273449" }}>
                      {record.model}
                    </TableCell>

                    <TableCell sx={{ borderColor: "#273449" }}>
                      <Chip
                        label={record.status}
                        size="small"
                        color={record.status === "success" ? "success" : "error"}
                        variant="outlined"
                      />
                    </TableCell>

                    <TableCell sx={{ color: "#CBD5E1", borderColor: "#273449" }}>
                      {record.promptTokens.toLocaleString()}
                    </TableCell>

                    <TableCell sx={{ color: "#CBD5E1", borderColor: "#273449" }}>
                      {record.completionTokens.toLocaleString()}
                    </TableCell>

                    <TableCell sx={{ color: "#CBD5E1", borderColor: "#273449" }}>
                      {record.totalTokens.toLocaleString()}
                    </TableCell>

                    <TableCell sx={{ color: "#CBD5E1", borderColor: "#273449" }}>
                      {record.latencyMs !== null
                        ? `${record.latencyMs} ms`
                        : "—"}
                    </TableCell>

                    <TableCell sx={{ color: "#CBD5E1", borderColor: "#273449" }}>
                      {formatCost(record.cost)}
                    </TableCell>

                    <TableCell
                      sx={{
                        color: "#94A3B8",
                        borderColor: "#273449",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {formatDate(record.createdAt)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={pagination.totalRecords}
          page={pagination.page - 1}
          rowsPerPage={pagination.limit}
          rowsPerPageOptions={[10]}
          onPageChange={(_, newPage) => onPageChange(newPage + 1)}
          onRowsPerPageChange={() => {}}
          sx={{
            color: "#94A3B8",
            borderTop: "1px solid #273449",
            "& .MuiTablePagination-selectIcon": {
              color: "#94A3B8",
            },
            "& .MuiTablePagination-actions button": {
              color: "#F8FAFC",
            },
            "& .Mui-disabled": {
              color: "#475569 !important",
            },
          }}
        />
      </CardContent>
    </Card>
  );
};

export default RecentRequests;
