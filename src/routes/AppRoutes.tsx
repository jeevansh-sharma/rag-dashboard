import { Routes, Route, Navigate } from "react-router-dom";


import ChatApp from "../pages/ChatApp";
import DashboardPage from "../pages/DashboardPage";
import CollectionsPage from "../pages/CollectionsPage";
import DocumentsPage from "../pages/DocumentsPage";
import MainLayout from "../MainLayout";

interface AppRoutesProps {
  user: any;
  modelList: any[];
  onLogout: () => void;
}

const AppRoutes = ({
  user,
  modelList,
  onLogout,
}: AppRoutesProps) => {
  return (
    <Routes>
      <Route
        element={
          <MainLayout user={user} onLogout={onLogout} />
        }
      >
        <Route
          path="/chat"
          element={
            <ChatApp
              user={user}
              onLogout={onLogout}
              modelList={modelList}
            />
          }
        />

        <Route
          path="/dashboard"
          element={<DashboardPage user={user} />}
        />

        <Route
          path="/collections"
          element={<CollectionsPage />}
        />

        <Route
          path="/collections/:collectionId"
          element={<DocumentsPage />}
        />

        <Route
          path="/"
          element={<Navigate to="/chat" replace />}
        />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/chat" replace />}
      />
    </Routes>
  );
};

export default AppRoutes;