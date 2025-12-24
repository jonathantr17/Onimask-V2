// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const logueado = localStorage.getItem("logueado") === "true";
  return logueado ? children : <Navigate to="/login" replace />;
}