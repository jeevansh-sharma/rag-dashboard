import { useEffect, useState } from "react";
import AuthPage from "./pages/AuthPage";
import ChatApp from "./pages/ChatApp";
import { getCurrentUser, logout, refreshAccessToken } from "./services/authService";
import { setAccessToken } from "./services/apiClient";
import Sidebar from "./components/Sidebar";
import { Box } from "@mui/material";
import DashboardPage from "./pages/DashboardPage";
import { getModels } from "./services/usageService";
import DocumentsPage from "./pages/DocumentsPage";
import CollectionsPage from "./pages/CollectionsPage";
import AppRoutes from "./routes/AppRoutes";



function App() {
  const [session, setSession] = useState(null)
  const [initialized, setInitialized] = useState(false)
  const [activeTab, setActiveTab] = useState("chat");
  const [modelList,setModelList] = useState([]);
  useEffect(() => {
    async function initializeSession(){
       try{
        const token = await refreshAccessToken();
        setAccessToken(token);
        const user = await getCurrentUser(token);
        setSession({user})
        const models = await getModels();
        setModelList(models)
       }catch{
        setAccessToken(null);
        setSession(null);
       }finally{
        setInitialized(true);
       }
  }
   initializeSession();
  },[])

  async function handleLogout(){
     try{
      await logout();

     }finally{
      setAccessToken(null);
      setSession(null);
     }
  }
  
  if(!initialized){
    return null;
  }
  if (!session) {
    return (
      <AuthPage onAuthenticated={(data) =>{
        setSession({user : data.user})
        setAccessToken(data.accessToken)
      }} />
    );
  }
  return (
    <AppRoutes
      user={session.user}
      modelList={modelList}
      onLogout={handleLogout}
    />
  );
}

export default App;