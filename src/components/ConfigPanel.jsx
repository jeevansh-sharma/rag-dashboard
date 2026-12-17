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
import react, { useState } from "react";
function ConfigPanel() {
  const [strategy, setStrategy] = useState("hybrid");
  const [topK, setTopK] = useState(6);
  const [reranking, setReranking] = useState(true);
  const [model, setModel] = useState("gpt-4o-mini");

  return (
    <Box
      sx={{
        width: 280,
        flexShrink: 0,
        borderLeft: 1,
        borderColor: "divider",
        p: 2.5,
        bgcolor: "background.paper",
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1} mb={3}>
        <Chat fontSize="small" />
        <Typography fontWeight={600}>Configuration</Typography>
        <Box flexGrow={1} />
        <Chip label="LIVE" size="small" color="success" />
      </Stack>

      <Stack spacing={3}>
        <Box>
          <Typography variant="caption" color="text.secondary">
            KNOWLEDGE BASE
          </Typography>
          <Select fullWidth size="small" defaultValue="engineering" sx={{ mt: 1 }}>
            <MenuItem value="engineering">Engineering Docs</MenuItem>
            <MenuItem value="policies">Company Policies</MenuItem>
            <MenuItem value="all">All Documents</MenuItem>
          </Select>
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary">
            RETRIEVAL STRATEGY
          </Typography>
          <Select
            fullWidth
            size="small"
            value={strategy}
            onChange={(e) => setStrategy(e.target.value)}
            sx={{ mt: 1 }}
          >
            <MenuItem value="dense">Dense Retrieval</MenuItem>
            <MenuItem value="sparse">Sparse Retrieval (BM25)</MenuItem>
            <MenuItem value="hybrid">Hybrid Search</MenuItem>
            <MenuItem value="multi-query">Multi Query</MenuItem>
            <MenuItem value="hyde">HyDE</MenuItem>
          </Select>
          <Typography variant="caption" color="text.secondary">
            Choose how relevant chunks are retrieved.
          </Typography>
        </Box>

        <Box>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="caption" color="text.secondary">
              TOP K RESULTS
            </Typography>
            <Typography variant="body2" color="primary.main">
              {topK}
            </Typography>
          </Stack>
          <Slider
            value={topK}
            min={1}
            max={20}
            onChange={(_, value) => setTopK(value)}
          />
        </Box>

        <Divider />

        <Stack direction="row" justifyContent="space-between">
          <Box>
            <Typography fontSize={13} fontWeight={500}>
              Reranking
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Reorder retrieved chunks
            </Typography>
          </Box>
          <Switch
            checked={reranking}
            onChange={(e) => setReranking(e.target.checked)}
          />
        </Stack>

        <Divider />

        <Box>
          <Typography variant="caption" color="text.secondary">
            LLM MODEL
          </Typography>
          <Select
            fullWidth
            size="small"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            sx={{ mt: 1 }}
          >
            <MenuItem value="gpt-4o-mini">GPT-4o Mini</MenuItem>
            <MenuItem value="gpt-4o">GPT-4o</MenuItem>
            <MenuItem value="local-model">Local Model</MenuItem>
          </Select>
        </Box>
      </Stack>

      <Box mt={5}>
        <Chip
          icon={<Chat />}
          label="Configuration ready"
          color="success"
          variant="outlined"
          size="small"
        />
        <Typography variant="caption" color="text.secondary" display="block" mt={1}>
          Settings currently affect the UI preview only.
        </Typography>
      </Box>
    </Box>
  );
}

export default ConfigPanel;