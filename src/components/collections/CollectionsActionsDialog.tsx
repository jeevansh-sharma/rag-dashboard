
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Stack,
    CircularProgress,
    Alert,
} from "@mui/material";

import Database from "@mui/icons-material/Storage";
import { DeleteOutlined } from "@mui/icons-material";

type CollectionAction = "delete" | "ingestion";

interface CollectionActionDialogProps {
    open: boolean;
    action: CollectionAction;
    collectionName: string;
    loading?: boolean;
    error?: string;
    onClose: () => void;
    onConfirm: () => void;
}

const COLORS = {
    panel: "#151B2D",
    border: "#334155",
    text: "#F8FAFC",
    secondary: "#94A3B8",
    accent: "#635BFF",
    accentHover: "#5148E5",
    danger: "#EF4444",
};

const CollectionActionDialog = ({
    open,
    action,
    collectionName,
    loading = false,
    error,
    onClose,
    onConfirm,
}: CollectionActionDialogProps) => {
    const isDelete = action === "delete";

    const title = isDelete
        ? "Delete Collection"
        : "Start Ingestion";

    const description = isDelete
        ? `Are you sure you want to delete "${collectionName}"? This action cannot be undone.`
        : `Are you sure you want to start ingestion for "${collectionName}"? Its documents will be queued for processing.`;

    const confirmText = isDelete
        ? "Delete Collection"
        : "Start Ingestion";

    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : onClose}
            fullWidth
            maxWidth="xs"
            slotProps={{
                paper : {sx: {
                    bgcolor: COLORS.panel,
                    color: COLORS.text,
                    border: `1px solid ${COLORS.border}`,
                    borderRadius: 3,
                },
            }
            }}
        >
            <DialogTitle sx={{ fontWeight: 600 }}>
                {title}
            </DialogTitle>

            <DialogContent>
                <Stack spacing={2}>
                    <Stack
                        spacing={2}
                        sx={{direction: "row",alignItems: "center"}}
                    >
                        {isDelete ? (
                            <DeleteOutlined
                                sx={{
                                    fontSize: 36,
                                    color: COLORS.danger,
                                }}
                            />
                        ) : (
                            <Database
                                sx={{
                                    fontSize: 36,
                                    color: COLORS.accent,
                                }}
                            />
                        )}

                        <Typography
                            variant="body2"
                            sx={{ color: COLORS.secondary }}
                        >
                            {description}
                        </Typography>
                    </Stack>

                    {error && (
                        <Alert severity="error">
                            {error}
                        </Alert>
                    )}
                </Stack>
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
                <Button
                    onClick={onClose}
                    disabled={loading}
                    sx={{ color: COLORS.secondary }}
                >
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    onClick={onConfirm}
                    disabled={loading}
                    sx={{
                        bgcolor: isDelete
                            ? COLORS.danger
                            : COLORS.accent,
                        "&:hover": {
                            bgcolor: isDelete
                                ? "#DC2626"
                                : COLORS.accentHover,
                        },
                    }}
                >
                    {loading ? (
                        <CircularProgress
                            size={20}
                            color="inherit"
                        />
                    ) : (
                        confirmText
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CollectionActionDialog;
