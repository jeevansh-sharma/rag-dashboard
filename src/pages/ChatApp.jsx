
 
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
import Sidebar from "../components/Sidebar"
import ChatPanel from "../components/ChatPanel";
import DocumentPanel from "../components/DocumentPanel"
function ChatApp(props){
    
    return (
       
      

    <Box flex={1} display="flex" flexDirection="column" minWidth={0}>
        <AppBar
          position="static"
          color="transparent"
          elevation={0}
          sx={{ borderBottom: 1, borderColor: "divider" }}
        >
          <Toolbar sx={{ minHeight: "60px !important" }}>
            <Typography variant="body2" color="text.secondary">
              Workspace / <strong>Chat</strong>
            </Typography>
            <Box flexGrow={1} />
            <Chip
              label="LiteLLM Local"
              color="success"
              variant="outlined"
              size="small"
              sx = {{ml: 1}}
            />
          </Toolbar>
        </AppBar>

        <Box flex={1} display="flex"  sx= {{mt:2, ml:2,mr:2}}>
        
            
            <Box display="flex" minWidth={0} > 
              <ChatPanel modelList = {props.modelList}/>
              {/* <ConfigPanel /> */}
            </Box>
            
          
        </Box>
      </Box>
    
    )
}



export default ChatApp;