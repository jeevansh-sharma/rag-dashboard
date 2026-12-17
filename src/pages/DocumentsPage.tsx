import { useEffect, useRef, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import AddIcon from "@mui/icons-material/Add";
import {
  deleteDocumentByIdApi,
  getDocumentByIdApi,
  listDocumentsApi,
  uploadDocumentApi,
} from "../services/documentService";
import { Document } from "../types/documenTypes";
import { DeleteOutlineOutlined } from "@mui/icons-material";
import DocumentsTable from "../components/documents/DocumentTable";
import DocumentDetailsDialog from "../components/documents/DocumentDetailsDialog";
import { useParams } from "react-router-dom";

const COLORS = {
  background: "#0B1020",
  panel: "#151B2D",
  input: "#1E293B",
  border: "#334155",
  text: "#F8FAFC",
  secondary: "#94A3B8",
  accent: "#635BFF",
  accentHover: "#5148E5",
};

const mockDocuments = [
  {
    id: "1",
    name: "research-paper.pdf",
    size: "2.4 MB",
    status: "Completed",
  },
  {
    id: "2",
    name: "technical-notes.docx",
    size: "1.2 MB",
    status: "Processing",
  },
  {
    id: "3",
    name: "documentation.txt",
    size: "500 KB",
    status: "Uploaded",
  },
];

const DocumentsPage = () => {
  const { collectionId } = useParams<{
    collectionId: string;
  }>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [documentData, setDocumentsData] = useState<Document[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [selectDocument, setSelectDocument] = useState<Document | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [aggregatedStats, setAggregatedStats] = useState({
    completed: 0,
    failed: 0,
    uploaded: 0,
    total: 0,
    processing: 0,
  })
  const onView = async (id: string) => {
    setDetailsOpen(true);
    setDetailsLoading(true);
    setSelectDocument(null);
    try{
      console.log(id,"mydifdfsfsddssdsd")
      const result = await getDocumentByIdApi(id,collectionId as string);
      setSelectDocument(result.data);

    }catch(error){
      console.log(error,"failed to fetch docus");
    }
    finally{
      setDetailsLoading(false);
    }

  };
  const onDelete = async (id: string) => {
    console.log(id);
    console.log(collectionId,"sfsdfsdfsds")
    try{
      await deleteDocumentByIdApi(id,collectionId as string);

    }catch(error){
      console.log(error,"unable to delete")
    }finally{
      await dataFind(1);
      
    }
  };
  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const validFiles = Array.from(files).filter((file) => {
      const extension = file.name.split(".").pop()?.toLowerCase();

      return (
        ["pdf", "docx", "txt"].includes(extension || "") &&
        file.size <= 10 * 1024 * 1024
      );
    });

    setSelectedFiles((previous) => [...previous, ...validFiles]);
  };
  // const sizeInMB = (size: number): string =>
  //   `${(size / (1024 * 1024).toFixed(2)} MB`;
  const handleRemoveFile = (indexToRemove: number) => {
    setSelectedFiles((previous) =>
      previous.filter((_, index) => index !== indexToRemove),
    );
  };
  const handleUpload = async () => {
    if (selectedFiles.length === 0 || isUploading) return;

    setIsUploading(true);

    try {
      for (const file of selectedFiles) {
        await uploadDocumentApi(file,collectionId as string);
      }

      setSelectedFiles([]);
      
    } catch (error) {
      console.error("Document upload failed:", error);
    } finally {
      dataFind(1);
      setIsUploading(false);
    }
  };
  const dataFind = async (page: number) => {
    setLoading(true);

    const data = await listDocumentsApi(page,10,collectionId as string);
    setAggregatedStats(data.stats);
    console.log(data.data,"dfdfdsfsdf");
    setDocumentsData(data.data);
    console.log(data.pagination,"dfdsfsdfds");
    setPagination(data.pagination);
    setLoading(false);
  };
  useEffect(() => {
    dataFind(1);
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100%",
        widht: "100%",
        color: COLORS.text,
        display: "flex",
        flexDirection: "column",
        flex: 1,
      }}
    >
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
              Documents
            </Typography>

            <Typography
              variant="body2"
              sx={{ mt: "0.5", mb: "2" }}
              color="text.secondary"
            >
              Manage your knowledge base and uploaded files.
            </Typography>
          </Box>
        </Box>
      </Box>
      <Stack spacing={3} sx={{ p: 2 }}>
        {/* Page heading */}

        {/* <Box>
          <Typography variant="h5" sx={{fontWeight : 700}}>
            Documents
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: COLORS.secondary, mt: 0.5 }}
          >
            Manage your knowledge base and uploaded files.
          </Typography>
        </Box> */}

        {/* Statistics */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(5, 1fr)",
            },
            gap: 2,
          }}
        >
          {[
            { label: "Total Documents", value: aggregatedStats.total },
            { label: "Completed", value: aggregatedStats.completed },
            { label: "Processing", value:aggregatedStats.processing },
            {label: "Failed",value: aggregatedStats.failed},
          {label: "Uploaded",value: aggregatedStats.uploaded}
          ].map((item) => (
            <Paper
              key={item.label}
              sx={{
                p: 2.5,
                backgroundColor: COLORS.panel,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 3,
                color: COLORS.text,
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {item.value}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: COLORS.secondary, mt: 0.5 }}
              >
                {item.label}
              </Typography>
            </Paper>
          ))}
        </Box>

        {/* Upload section */}
        <Paper
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            handleFiles(event.dataTransfer.files);
          }}
          sx={{
            p: 4,
            textAlign: "center",
            backgroundColor: COLORS.panel,
            border: `1px dashed ${isDragging ? COLORS.accent : COLORS.border}`,
            borderRadius: 3,
          }}
        >
          <CloudUploadIcon sx={{ fontSize: 42, color: "#A5B4FC", mb: 1 }} />

          <Typography variant="h6" color={COLORS.text}>
            Upload your documents
          </Typography>

          <Typography variant="body2" sx={{ color: COLORS.secondary, mt: 1 }}>
            Drag and drop files here, or browse your computer.
          </Typography>

          <Typography
            variant="caption"
            sx={{ color: COLORS.secondary, display: "block", mt: 1 }}
          >
            PDF, DOCX, TXT · Maximum 10 MB per file
          </Typography>

          <input
            ref={fileInputRef}
            type="file"
            hidden
            multiple
            accept=".pdf,.docx,.txt"
            onChange={(event) => {
              handleFiles(event.target.files);
              event.target.value = "";
            }}
          />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => fileInputRef.current?.click()}
              sx={{
                mt: 2.5,
                backgroundColor: COLORS.accent,
                "&:hover": {
                  backgroundColor: COLORS.accentHover,
                },
                textTransform: "none",
                borderRadius: 2,
              }}
            >
              Browse files
            </Button>
            <Button
              variant="contained"
              onClick={handleUpload}
              sx={{ mt: 2.5, borderRadius: 2 }}
              disabled={selectedFiles.length === 0 || isUploading}
            >
              {isUploading ? "Uploading..." : "Upload Documents"}
            </Button>
          </Box>

          {selectedFiles.length > 0 && (
            <Box sx={{ mt: 2 }}>
              {selectedFiles.map((file, index) => (
                <Box
                  key={`${file.name}-${index}`}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography>{file.name}</Typography>

                  <IconButton onClick={() => handleRemoveFile(index)}>
                    <DeleteOutlineOutlined />
                  </IconButton>
                </Box>
              ))}
            </Box>
          )}
        </Paper>

        {/* Document list */}
        {/* <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Your documents
          </Typography>

          <Paper
            sx={{
              backgroundColor: COLORS.panel,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            {documentData.map((document, index) => (
              <Box
                key={document.id}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  p: 2,
                  borderBottom:
                    index !== mockDocuments.length - 1
                      ? `1px solid ${COLORS.border}`
                      : "none",
                }}
              >
                <Box>
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 600 }}
                    color={COLORS.text}
                  >
                    {document.originalName}
                  </Typography>
                  <Typography variant="caption" color={COLORS.secondary}>
                    {sizeInMB(document.fileSize)}
                  </Typography>
                </Box>

                <Typography
                  variant="caption"
                  sx={{
                    color:
                      document.status === "completed"
                        ? "#22C55E"
                        : document.status === "processing"
                          ? "#F59E0B"
                          : COLORS.secondary,
                    fontWeight: 600,
                  }}
                >
                  {document.status}
                </Typography>
              </Box>
            ))}
          </Paper>
        </Box> */}
        <DocumentsTable
          documents={documentData}
          loading={loading}
          pagination={pagination}
          onView={onView}
          onDelete={onDelete}
          onPageChange={dataFind}
        />
        <DocumentDetailsDialog
           open ={detailsOpen}
           document = {selectDocument}
           loading = {detailsLoading}
           onClose ={() =>{
            setDetailsOpen(false);
            setSelectDocument(null);
           }}
        />
      </Stack>
    </Box>
  );
};

export default DocumentsPage;
