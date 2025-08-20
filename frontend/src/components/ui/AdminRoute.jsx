import React from "react";
import { Navigate } from "react-router-dom";
import {useAuth} from "../../context/AuthContext"; // Assuming you have a custom hook to get current user

export default function AdminRoute({ children }) {
  const { user } = useAuth(); // get logged-in user

  if (!user) {
    // Not logged in
    return <Navigate to="/login" />;
  }

  if (user.role !== "admin") {
    // Logged in but not admin
    return <Navigate to="/" />;
  }

  // User is admin
  return children;
}
