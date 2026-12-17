
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Box,
    Typography,
    Chip,
    Divider,
    CircularProgress,
} from "@mui/material";
import { Document } from "../../types/documenTypes";



interface DocumentDetailsDialogProps {
    open: boolean;
    document: Document | null;
    loading: boolean;
    onClose: () => void;
}

const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const DocumentDetailsDialog = ({
    open,
    document,
    loading,
    onClose,
}: DocumentDetailsDialogProps) => {

    const getStatusColor = (status: Document["status"]) => {
        switch (status) {
            case "completed": return "success";
            case "processing": return "info";
            case "failed": return "error";
            default: return "warning";
        }
    };

    const details = document
        ? [
            { label: "File name", value: document.originalName },
            { label: "File type", value: document.mimeType },
            { label: "File size", value: formatFileSize(document.fileSize) },
            { label: "Document ID", value: document.id },
            { label: "Uploaded on", value: formatDate(document.createdAt) },
            {lable: "Ingested on ", value: formatDate(document.ingestedAt)},
            { label: "Chunk Count", value: document.chunkCount},
            { label: "CheckSum", value: document.checkSum },
        ]
        : [];

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
            slotProps={{
                paper: {
                    sx: {
                        bgcolor: "#151D30",
                        color: "#F8FAFC",
                        border: "1px solid #273449",
                        borderRadius: 3,
                    },
                },
            }}
        >
            <DialogTitle sx={{ fontWeight: 600 }}>
                Document Details
            </DialogTitle>

            <Divider sx={{ borderColor: "#273449" }} />

            <DialogContent sx={{ p: 3 }}>
                {loading ? (
                    <Box sx={{
                        display: "flex",
                        justifyContent: "center",
                        py: 5
                    }}>
                        <CircularProgress sx={{ color: "#635BFF" }} />
                    </Box>
                ) : !document ? (
                    <Typography color="#94A3B8">
                        Unable to load document details.
                    </Typography>
                ) : (
                    <Box>
                        <Box sx={{ mb: 3 }}>
                            <Typography
                                variant="body2"
                                sx={{ color: "#94A3B8", mb: 1 }}
                            >
                                Processing status
                            </Typography>

                            <Chip
                                label={document.status}
                                size="small"
                                color={getStatusColor(document.status)}
                                variant="outlined"
                            />
                        </Box>

                        <Divider sx={{
                            borderColor: "#273449",
                            mb: 2
                        }} />

                        {details.map((item) => (
                            <Box
                                key={item.label}
                                sx={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "flex-start",
                                    gap: 2,
                                    py: 1.5,
                                }}
                            >
                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: "#94A3B8",
                                        minWidth: 110,
                                    }}
                                >
                                    {item.label}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: "#F8FAFC",
                                        textAlign: "right",
                                        overflowWrap: "anywhere",
                                    }}
                                >
                                    {item.value}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                )}
            </DialogContent>

            <Divider sx={{ borderColor: "#273449" }} />

            <DialogActions sx={{ p: 2 }}>
                <Button
                    onClick={onClose}
                    sx={{
                        color: "#94A3B8",
                        textTransform: "none",
                    }}
                >
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default DocumentDetailsDialog;
