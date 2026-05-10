import { createBrowserRouter } from "react-router";
import Splash from "./screens/Splash";
import Onboarding from "./screens/Onboarding";
import Home from "./screens/Home";
import Login from "./screens/Login";
import Register from "./screens/Register";
import AgriculteurDashboard from "./screens/agriculteur/Dashboard";
import MachineMonitor from "./screens/agriculteur/MachineMonitor";
import AddMachine from "./screens/agriculteur/AddMachine";
import Notifications from "./screens/agriculteur/Notifications";
import SendReclamation from "./screens/agriculteur/SendReclamation";
import SortingHistory from "./screens/agriculteur/SortingHistory";
import TechnicienDashboard from "./screens/technicien/Dashboard";
import ReclamationsList from "./screens/technicien/ReclamationsList";
import UpdateReclamation from "./screens/technicien/UpdateReclamation";
import AdminDashboard from "./screens/admin/Dashboard";
import UserManagement from "./screens/admin/UserManagement";
import AssignTechnician from "./screens/admin/AssignTechnician";
import Chat from "./screens/Chat";
import Profile from "./screens/Profile";
import NotFound from "./screens/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Splash />,
  },
  {
    path: "/onboarding",
    element: <Onboarding />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/agriculteur",
    children: [
      { index: true, element: <AgriculteurDashboard /> },
      { path: "machine", element: <MachineMonitor /> },
      { path: "add-machine", element: <AddMachine /> },
      { path: "notifications", element: <Notifications /> },
      { path: "reclamation", element: <SendReclamation /> },
      { path: "history", element: <SortingHistory /> },
    ],
  },
  {
    path: "/technicien",
    children: [
      { index: true, element: <TechnicienDashboard /> },
      { path: "reclamations", element: <ReclamationsList /> },
      { path: "reclamation/:id", element: <UpdateReclamation /> },
    ],
  },
  {
    path: "/admin",
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "users", element: <UserManagement /> },
      { path: "assign", element: <AssignTechnician /> },
    ],
  },
  {
    path: "/chat",
    element: <Chat />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
