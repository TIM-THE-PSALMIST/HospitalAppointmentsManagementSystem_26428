import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles }) => {
  const userRole = localStorage.getItem("userRole");
  const token = localStorage.getItem("token");

  // 1. If no token or role (not logged in), go to Login
  if (!token || !userRole) {
    return <Navigate to="/login" replace />;
  }

  // 2. (Optional) If we want to restrict specific pages to "Admin" only
  if (allowedRoles && !allowedRoles.includes(userRole)) {
    // If user is restricted, send them to dashboard
    return <Navigate to="/dashboard" replace />;
  }

  // 3. If authorized, render the page
  return <Outlet />;
};

export default ProtectedRoute; // <--- THIS LINE IS CRITICAL