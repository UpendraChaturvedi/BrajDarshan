import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Pages
import Home from "./pages/Home"; // 👈 IMPORT HOME
import Login from "./pages/Login";
import Register from "./pages/Register";
import Planner from "./pages/Planner";
import AdminDashboard from "./pages/AdminDashboard";
import ProviderDashboard from "./pages/ProviderDashboard";
import Guide from "./pages/Guide";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* 👇 ADD HOME ROUTE */}
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboard Routes */}
          <Route path="/planner" element={<Planner />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/provider" element={<ProviderDashboard />} />
          <Route path="/guide" element={<Guide />} />

          {/* Default Redirect: If route not found, go to Home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
