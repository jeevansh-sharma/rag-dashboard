import { useState } from "react";
import { useEffect, useRef } from "react";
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
  CircularProgress,
} from "@mui/material";
import Add from "@mui/icons-material/Add";
import Send from "@mui/icons-material/Send";
import CloudUpload from "@mui/icons-material/CloudUpload";
import PsychologyIcon from "@mui/icons-material/Psychology";
import Chat from "@mui/icons-material/Chat";
import { AttachFile } from "@mui/icons-material";
import { keyframes } from "@mui/material/styles";
import { apiRequest } from "../services/apiClient";
import UsageRangeFilter from "./dashboard/UsageRangeFilter";
import ModelFilter from "./dashboard/ModelFilter";
import { getModels } from "../services/usageService";

const sendChat = async (input,model = "local-llama") => {
  //console.log(token);
  const response = await apiRequest(
    `http://localhost:3000/middleware/v1/ex/api/ask`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: input,
        model: model,
      }),
    },
  );
  return response.json();
};


const bounce = keyframes`
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.4;
  }
  30% {
    transform: translateY(-5px);
    opacity: 1;
  }
`;

function ChatPanel(props) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your RAG assistant. Ask me anything about your uploaded documents. I'll retrieve relevant context and provide answers with citations.",
    },
  ]);
  const [model,setModel] = useState("local-llama");
  const messagesEndRef = useRef(null);
  const [content, setContent] = useState(
    "This is a UI preview. We'll connect the retrieval engine and LiteLLM shortly.",
  );
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setInput(""); // Clear the input field after sending the message
    const chatResponse = await sendChat(input,model); // Call the sendChat function to send the message to the backend

    setContent(chatResponse.answer); // Update the content state with the response from the backend
    setLoading(false);
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: chatResponse.answer,
      },
    ]);
  };
  useEffect(() => {
    console.log("end")
 const container = messagesEndRef.current;
console.log("Ref value:", messagesEndRef.current);
  if (container) {
     console.log("endfsdfsd")
     console.log("Scroll height:", container.scrollHeight);
    console.log("Visible height:", container.clientHeight);
    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }
  
}, [messages,loading]);




  return (
   <Stack
  sx={{
    flex: 1,
    minWidth: 0,
    minHeight: 0,
    height: "100%",
    
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  }}
  spacing={2}
>
      <Box sx={{display: "flex",flexDirection: "column", flexShrink: 0}}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="overline" color="primary">
            AI WORKSPACE
          </Typography>
        </Stack>
        <Box  sx={{display: "flex", justifyContent: "space-between"}}>
<Box>
      <Typography variant="h5" mt={1}>
          Chat with your knowledge base
        </Typography>

        <Typography variant="body2" color="text.secondary" mt={0.5}>
          Ask questions and get answers grounded in your documents.
        </Typography>
      </Box>
      <ModelFilter onChange={setModel} value = {model} modelList={props.modelList}/>
      </Box>
      </Box>
    <Box
  sx={{
    minHeight: 0,
    height: "700px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  }}
>
     <Box
  ref={messagesEndRef}
  sx={{
    flex: 1,
    minHeight: 0,
    overflowY: "auto",
    py: 3,
    scrollbarWidth: "thin",
    scrollbarColor: "#555 transparent",
    "&::-webkit-scrollbar": {
      width: "6px",
    },
    "&::-webkit-scrollbar-track": {
      background: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "#555",
      borderRadius: "10px",
    },
    "&::-webkit-scrollbar-thumb:hover": {
      backgroundColor: "#777",
    },
  }}
>
        {messages.map((message, index) => {
          const isAssistant = message.role === "assistant";

          return (
            <Stack
              key={index}
              direction="row"
              spacing={1.5}
              sx={{mt: 3}}
              alignItems="flex-start"
            >
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  bgcolor: isAssistant ? "#27385E" : "#254137",
                }}
              >
                {isAssistant ? <Chat /> : <Chat />}
              </Avatar>

              <Box flex={1}>
                <Typography fontSize={12} fontWeight={600} mb={1}>
                  {isAssistant ? "RAG Assistant" : "You"}
                </Typography>

                <Paper
  variant="outlined"
  sx={{
    p: 1,
    flexShrink: 0,
  }}
>
                  <Typography variant="body2" lineHeight={1.8}>
                    {message.content}
                  </Typography>
                </Paper>
              </Box>
            </Stack>
          );
        })}
        
{loading && (
  <Stack
    direction="row"
    spacing={1.5}
    alignItems="flex-start"
    sx={{mt: 3}}
  >
    <Avatar
      sx={{
        width: 34,
        height: 34,
        bgcolor: "#27385E",
      }}
    >
      <Chat />
    </Avatar>

    <Box flex={1}>
      <Typography fontSize={12} fontWeight={600} mb={1}>
        RAG Assistant
      </Typography>

      <Paper
        variant="outlined"
        sx={{
          p: 2,
          borderColor: "divider",
          bgcolor: "background.paper",
          maxWidth: 100,
          borderRadius: 3,
        }}
      >
        <Stack direction="row" spacing={0.8} alignItems="center">
          {[0, 1, 2].map((dot) => (
            <Box
              key={dot}
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                bgcolor: "text.secondary",
                animation: `${bounce} 1.2s infinite ease-in-out`,
                animationDelay: `${dot * 0.2}s`,
              }}
            />
          ))}
        </Stack>
      </Paper>
    </Box>
  </Stack>
)}
      </Box>

      <Paper variant="outlined" sx={{ p: 1,flexShrink:0  }}>
        <TextField 
          fullWidth
          multiline
          maxRows={4}
          placeholder="Ask anything about your documents..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          variant="standard"
          slotProps={{
            input: { disableUnderline: true },
          }}
        />

        <Box
          direction="row"
          sx={{
            display: "flex",
            mt: 3,
            alignItems: "flex-end",
            justifyContent: "space-between ",
          }}
        >
          <Button size="small" color="inherit" startIcon={<AttachFile />}>
            Attach
          </Button>
          
          <IconButton
            color="primary"
            onClick={sendMessage}
            disabled={!input.trim()}
          >
            <Send />
          </IconButton>
        </Box>
      </Paper>
    </Box>
    </Stack>
  );
}

export default ChatPanel;
