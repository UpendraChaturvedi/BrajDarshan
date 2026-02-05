import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useContext(AuthContext);

  // 1. If not logged in, kick to Login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 2. If logged in but wrong role (e.g. Visitor trying to see Admin)
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  // 3. If allowed, show the page
  return children;
};

export default ProtectedRoute;
