import {
  createBrowserRouter,
  Navigate
} from "react-router-dom";

import App from "./App";

import AppLayout from "../components/layout/AppLayout.tsx";

import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import ChatPage from "../features/ai/pages/ChatPage";
import HealthcarePage from "../features/healthcare/pages/HealthcarePage";
import GovernmentPage from "../features/government/pages/GovernmentPage";
import FinancePage from "../features/finance/pages/FinancePage";
import DocumentsPage from "../features/documents/pages/DocumentsPage";
import SettingsPage from "../features/settings/pages/SettingsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/login" replace />
      },
      {
        path: "login",
        element: <LoginPage />
      },
      {
        path: "register",
        element: <RegisterPage />
      }
    ]
  },
  {
    element: <AppLayout />,
    children: [
      {
        path: "dashboard",
        element: <DashboardPage />
      },
      {
        path: "chat",
        element: <ChatPage />
      },
      {
        path: "healthcare",
        element: <HealthcarePage />
      },
      {
        path: "government",
        element: <GovernmentPage />
      },
      {
        path: "finance",
        element: <FinancePage />
      },
      {
        path: "documents",
        element: <DocumentsPage />
      },
      {
        path: "settings",
        element: <SettingsPage />
      }
    ]
  }
]);

export default router;