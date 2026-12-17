
import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Stack,
} from "@mui/material";
import { createCollection, CreateCollectionInput } from "../../services/collectionService";



interface Props {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

const CreateCollectionDialog = ({
  open,
  onClose,
  onCreated,
}: Props) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [processingMode, setProcessingMode] =
    useState<"batch" | "microbatch">("microbatch");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreate = async () => {
    if (!name.trim()) {
      setError("Collection name is required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const payload: CreateCollectionInput = {
        name: name.trim(),
        description: description.trim(),
        processingMode,
      };

      await createCollection(payload);

      setName("");
      setDescription("");
      setProcessingMode("microbatch");

      onCreated();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;

    setName("");
    setDescription("");
    setError("");
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Create Collection</DialogTitle>

      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            label="Collection Name"
            fullWidth
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <FormControl fullWidth>
            <InputLabel>Processing Mode</InputLabel>

            <Select
              value={processingMode}
              label="Processing Mode"
              onChange={(e) =>
                setProcessingMode(
                  e.target.value as "batch" | "microbatch"
                )
              }
            >
              <MenuItem value="microbatch">Microbatch</MenuItem>
              <MenuItem value="batch">Batch</MenuItem>
            </Select>
          </FormControl>
        </Stack>

        {error && (
          <TextField
            value={error}
            error
            fullWidth
            multiline
            variant="standard"
            slotProps={{ input: { readOnly: true } }}
            sx={{ mt: 2 }}
          />
        )}
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={handleClose} disabled={loading}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleCreate}
          disabled={loading || !name.trim()}
        >
          {loading ? "Creating..." : "Create Collection"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateCollectionDialog;
