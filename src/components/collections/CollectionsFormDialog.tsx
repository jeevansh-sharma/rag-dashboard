
import { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    MenuItem,
    Stack,
    CircularProgress,
} from "@mui/material";
import { createCollection, updateCollection } from "../../services/collectionService";


const COLORS = {
    panel: "#151B2D",
    input: "#1E293B",
    border: "#334155",
    text: "#F8FAFC",
    secondary: "#94A3B8",
    accent: "#635BFF",
    accentHover: "#5148E5",
};

type ProcessingMode = "batch" | "microbatch";

interface Collection {
    id: string;
    name: string;
    description: string | null;
    processingMode: ProcessingMode;
}

interface CollectionFormDialogProps {
    open: boolean;
    mode: "create" | "update";
    collection?: Collection | null;
    onClose: () => void;
    onSuccess: () => void;
}

const CollectionFormDialog = ({
    open,
    mode,
    collection,
    onClose,
    onSuccess,
}: CollectionFormDialogProps) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [processingMode, setProcessingMode] =
        useState<ProcessingMode>("microbatch");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!open) return;

        if (mode === "update" && collection) {
            setName(collection.name);
            setDescription(collection.description || "");
            setProcessingMode(collection.processingMode);
        } else {
            setName("");
            setDescription("");
            setProcessingMode("microbatch");
        }

        setError("");
    }, [open, mode, collection]);

    const handleSubmit = async () => {
        if (!name.trim()) {
            setError("Collection name is required.");
            return;
        }

        setLoading(true);
        setError("");

        try {
            if (mode === "create") {
                await createCollection({
                    name: name.trim(),
                    description: description.trim(),
                    processingMode,
                });
            } else {
                // We'll connect the PATCH API here in the next step.
                await updateCollection({
                    name: name.trim(),
                    description: description.trim(),
                    processingMode,
                },collection?.id || "not");
                
            }

            onSuccess();
            onClose();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : onClose}
            fullWidth
            maxWidth="sm"
            slotProps={{
                paper: {
                    sx: {
                        bgcolor: COLORS.panel,
                        color: COLORS.text,
                        border: `1px solid ${COLORS.border}`,
                        borderRadius: 3,
                    },
                },
            }}
        >
            <DialogTitle sx={{ fontWeight: 600 }}>
                {mode === "create"
                    ? "Create Collection"
                    : "Update Collection"}
            </DialogTitle>

            <DialogContent>
                <Stack spacing={3} sx={{ mt: 1 }}>
                    <TextField
                        label="Collection Name"
                        value={name}
                        onChange={(event) => {
                            setName(event.target.value);
                            setError("");
                        }}
                        fullWidth
                        required
                        disabled={loading}
                        placeholder="e.g. Company Documentation"
                        sx={{
                            "& .MuiInputBase-root": {
                                bgcolor: COLORS.input,
                                color: COLORS.text,
                            },
                            "& .MuiInputLabel-root": {
                                color: COLORS.secondary,
                            },
                            "& .MuiOutlinedInput-notchedOutline": {
                                borderColor: COLORS.border,
                            },
                        }}
                    />

                    <TextField
                        label="Description"
                        value={description}
                        onChange={(event) =>
                            setDescription(event.target.value)
                        }
                        fullWidth
                        multiline
                        rows={3}
                        disabled={loading}
                        placeholder="Describe what this collection contains..."
                        sx={{
                            "& .MuiInputBase-root": {
                                bgcolor: COLORS.input,
                                color: COLORS.text,
                            },
                            "& .MuiInputLabel-root": {
                                color: COLORS.secondary,
                            },
                            "& .MuiOutlinedInput-notchedOutline": {
                                borderColor: COLORS.border,
                            },
                        }}
                    />

                    <TextField
                        select
                        label="Processing Mode"
                        value={processingMode}
                        onChange={(event) =>
                            setProcessingMode(
                                event.target.value as ProcessingMode
                            )
                        }
                        fullWidth
                        disabled={loading}
                        sx={{
                            "& .MuiInputBase-root": {
                                bgcolor: COLORS.input,
                                color: COLORS.text,
                            },
                            "& .MuiInputLabel-root": {
                                color: COLORS.secondary,
                            },
                            "& .MuiOutlinedInput-notchedOutline": {
                                borderColor: COLORS.border,
                            },
                        }}
                    >
                        <MenuItem value="microbatch">
                            Microbatch
                        </MenuItem>
                        <MenuItem value="batch">
                            Batch
                        </MenuItem>
                    </TextField>

                    {error && (
                        <TextField
                            value={error}
                            error
                            fullWidth
                            multiline
                            slotProps={{
                                input: { readOnly: true },
                            }}
                        />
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
                    onClick={handleSubmit}
                    disabled={loading || !name.trim()}
                    sx={{
                        bgcolor: COLORS.accent,
                        "&:hover": {
                            bgcolor: COLORS.accentHover,
                        },
                    }}
                >
                    {loading ? (
                        <CircularProgress size={20} color="inherit" />
                    ) : mode === "create" ? (
                        "Create Collection"
                    ) : (
                        "Save Changes"
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CollectionFormDialog;
