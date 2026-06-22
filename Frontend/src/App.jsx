import { Routes, Route } from "react-router-dom";

import Dashboard from "./components/DashBoard/DashBoard";
import AdminDashboard from "./pages/AdminDashboard";
import Users from "./pages/Users";

import Login from "./components/Login/Login";
import SignUp from "./components/Signup/SignUp";
import ProtectedRoute from "./components/ProductedRoutes";
import AdminRoute from "./context/AdminRoute";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<SignUp />}
      />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />

      <Route
        path="/users"
        element={
          <AdminRoute>
            <Users />
          </AdminRoute>
        }
      />
    </Routes>
  );
}

export default App;