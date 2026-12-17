
import {
  Card,
  CardContent,
  Box,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  TablePagination,
  Skeleton,
  Chip,
  IconButton,
} from "@mui/material";

import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";
import { Document, DocumentPagination } from "../../types/documenTypes";
import { DeleteOutlineOutlined } from "@mui/icons-material";
import { useEffect } from "react";



interface DocumentsTableProps {
  documents: Document[];
  loading: boolean;
  pagination: DocumentPagination;
  onPageChange: (page: number) => void;
  onView: (documentId: string) => void;
  onDelete: (documentId: string) => void;
}

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(2)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusColor = (status: Document["status"]) => {
  switch (status) {
    case "completed":
      return "success";
    case "processing":
      return "info";
    case "failed":
      return "error";
    default:
      return "warning";
  }
};

const DocumentsTable = ({
  documents,
  loading,
  pagination,
  onPageChange,
  onView,
  onDelete,
}: DocumentsTableProps) => {
  const headings = [
    "Document",
    "Type",
    "Size",
    "Status",
    "Uploaded",
    "Actions",
  ];
  useEffect(()=>{
    console.log("changes")
  },[documents])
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
            Your Documents
          </Typography>

          <Typography variant="body2" sx={{ color: "#94A3B8", mt: 0.5 }}>
            Manage your uploaded documents and processing status
          </Typography>
        </Box>

        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 750 }}>
            <TableHead>
              <TableRow>
                {headings.map((heading) => (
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
                    {Array.from({ length: 6 }).map((_, cellIndex) => (
                      <TableCell
                        key={cellIndex}
                        sx={{ borderColor: "#273449" }}
                      >
                        <Skeleton sx={{ bgcolor: "#273449" }} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : documents.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    align="center"
                    sx={{
                      py: 5,
                      color: "#94A3B8",
                      borderColor: "#273449",
                    }}
                  >
                    No documents uploaded yet.
                  </TableCell>
                </TableRow>
              ) : (
                documents.map((document) => (
                  <TableRow
                    key={document.id}
                    hover
                    sx={{
                      "&:hover": {
                        bgcolor: "#1E293B !important",
                      },
                    }}
                  >
                    <TableCell
                      sx={{
                        color: "#F8FAFC",
                        borderColor: "#273449",
                        fontWeight: 500,
                      }}
                    >
                      {document.originalName}
                    </TableCell>

                    <TableCell
                      sx={{
                        color: "#CBD5E1",
                        borderColor: "#273449",
                      }}
                    >
                      {document.mimeType.split("/").pop()?.toUpperCase()}
                    </TableCell>

                    <TableCell
                      sx={{
                        color: "#CBD5E1",
                        borderColor: "#273449",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {formatFileSize(document.fileSize)}
                    </TableCell>

                    <TableCell sx={{ borderColor: "#273449" }}>
                      <Chip
                        label={document.status}
                        size="small"
                        color={getStatusColor(document.status)}
                        variant="outlined"
                      />
                    </TableCell>

                    <TableCell
                      sx={{
                        color: "#94A3B8",
                        borderColor: "#273449",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {formatDate(document.createdAt)}
                    </TableCell>

                    <TableCell sx={{ borderColor: "#273449" }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={() => onView(document.id)}
                          sx={{ color: "#94A3B8" }}
                        >
                          <VisibilityOutlined fontSize="small" />
                        </IconButton>

                        <IconButton
                          size="small"
                          onClick={() => onDelete(document.id)}
                          sx={{ color: "#F87171" }}
                        >
                          <DeleteOutlineOutlined fontSize="small" />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={pagination.total}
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

export default DocumentsTable;
