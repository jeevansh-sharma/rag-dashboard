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
import { Collections, Dashboard, DocumentScanner } from "@mui/icons-material";
const drawerWidth = 250;
function Sidebar({ activeTab, setActiveTab, user, onLogout }) {
  const navItems = [
    { label: "Chat", icon: <Chat />, value: "chat" },
    { label: "Collections", icon: <Collections />, value: "collections" },
    {
      label: "Dashboard", icon: <Dashboard/>, value: "dashboard"
    }
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          borderRight: 1,
          borderColor: "divider",
          bgcolor: "#0E1118",
          p: 2,
        },
      }}
    >
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 4 }}>
        <Avatar sx={{ bgcolor: "primary.main", width: 36, height: 36 }}>
          <PsychologyIcon />
        </Avatar>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Retrieval Studio
        </Typography>
      </Stack>

      <Button
        fullWidth
        variant="contained"
        startIcon={<Add />}
        onClick={() => setActiveTab("chat")}
        sx={{ mb: 3, mt: 2 }}
      >
        New conversation
      </Button>

      <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
        WORKSPACE
      </Typography>

      <List disablePadding>
        {navItems.map((item) => (
          <ListItemButton
            key={item.value}
            selected={activeTab === item.value}
            onClick={() => setActiveTab(item.value)}
            sx={{ borderRadius: 2, mb: 0.5 }}
          >
            <ListItemIcon sx={{ minWidth: 38 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ my: 3 }} />

      <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
        KNOWLEDGE BASES
      </Typography>

      {["Engineering Docs", "Company Policies"].map((name) => (
        <ListItemButton key={name} sx={{ borderRadius: 2 }}>
          <ListItemIcon sx={{ minWidth: 38 }}>
            <DocumentScanner fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary={name}
            slotProps={{ primary: { sx: { fontSize: 12 } } }}
          />
        </ListItemButton>
      ))}

      <Box sx={{ flexGrow: 1 }} />

      <Divider sx={{ mb: 2 }} />

      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <Avatar sx={{ width: 34, height: 34 }}>{user.name.slice(0, 2)}</Avatar>
        <Box>
          <Typography sx={{ fontSize: 12, fontWeight: 600 }}>
            {user.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Personal workspace
          </Typography>
        </Box>
        <Box sx={{ flexGrow: 1 }} />
        <Chat fontSize="small" color="action" />
      </Stack>
      <Box
        sx={{
          display: "flex",
          border: "1px solid white",
          borderRadius: "8px",
          alignItems: "center",
          justifyContent: "center",
          mt: 2
        }}
      >
        <Button onClick={onLogout} color="error" sx={{ alignItems: "center" }}>
          Logout
        </Button>
      </Box>
    </Drawer>
  );
}
export default Sidebar;
