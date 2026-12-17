 
import { useState } from "react";
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Divider,
  Paper,
  Stack,
  TextField,
  Select,
  MenuItem,
  Slider,
  Switch,
  Avatar,
  Chip,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  InputAdornment,
} from "@mui/material";
import Add from "@mui/icons-material/Add";
import Send from "@mui/icons-material/Send";
import CloudUpload from "@mui/icons-material/CloudUpload";
import PsychologyIcon from "@mui/icons-material/Psychology";
import Chat from "@mui/icons-material/Chat"; 


function DocumentPanel() {
  const [files, setFiles] = useState([]);

  const handleUpload = (event) => {
    const selected = Array.from(event.target.files || []);
    setFiles((prev) => [
      ...prev,
      ...selected.map((file) => ({
        id: crypto.randomUUID(),
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
      })),
    ]);
    event.target.value = "";
  };

  return (
    <Box flex={1} p={4} sx={{ overflowY: "auto" }}>
      <Typography variant="h5">Documents</Typography>
      <Typography variant="body2" color="text.secondary" mt={1}>
        Upload and manage your knowledge base documents.
      </Typography>

      <Stack direction="row" spacing={2} mt={4}>
        {[
          ["Total documents", files.length],
          ["Indexed documents", 0],
        ].map(([label, value]) => (
          <Paper key={label} variant="outlined" sx={{ p: 2, flex: 1 }}>
            <Typography variant="caption" color="text.secondary">
              {label}
            </Typography>
            <Typography variant="h5" mt={1}>
              {value}
            </Typography>
          </Paper>
        ))}
      </Stack>

      <Paper
        variant="outlined"
        sx={{
          mt: 3,
          p: 5,
          textAlign: "center",
          borderStyle: "dashed",
          borderColor: "primary.main",
          bgcolor: "background.paper",
        }}
      >
        <CloudUpload color="primary" sx={{ fontSize: 45 }} />
        <Typography variant="h6" mt={2}>
          Upload your documents
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={1} mb={3}>
          Select PDF, DOCX, TXT or Markdown files.
        </Typography>

        <Button variant="contained" component="label">
          Select files
          <input
            type="file"
            hidden
            multiple
            accept=".pdf,.docx,.txt,.md"
            onChange={handleUpload}
          />
        </Button>
      </Paper>

      <Typography fontWeight={600} mt={4} mb={2}>
        Uploaded files ({files.length})
      </Typography>

      {files.map((file) => (
        <Paper
          key={file.id}
          variant="outlined"
          sx={{ p: 2, mb: 1, display: "flex", alignItems: "center", gap: 2 }}
        >
          <Chat color="primary" />
          <Box flex={1} minWidth={0}>
            <Typography variant="body2" noWrap>
              {file.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {file.size} · Pending ingestion
            </Typography>
          </Box>
          <IconButton
            size="small"
            color="error"
            onClick={() => setFiles((prev) => prev.filter((f) => f.id !== file.id))}
          >
            <Chat/>
          </IconButton>
        </Paper>
      ))}
    </Box>
  );
}
export default DocumentPanel;