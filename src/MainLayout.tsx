import { Box } from "@mui/material";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";



interface MainLayoutProps {
  user: any;
  onLogout: () => void;
}

const MainLayout = ({ user, onLogout }: MainLayoutProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const activeTab = location.pathname.startsWith("/collections")
    ? "collections"
    : location.pathname.startsWith("/dashboard")
    ? "dashboard"
    : "chat";

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar
        activeTab={activeTab}
        setActiveTab={(tab : any) => {
          const routes: Record<string, string> = {
            chat: "/chat",
            dashboard: "/dashboard",
            collections: "/collections",
          };

          navigate(routes[tab] || "/chat");
        }}
        user={user}
        onLogout={onLogout}
      />

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;