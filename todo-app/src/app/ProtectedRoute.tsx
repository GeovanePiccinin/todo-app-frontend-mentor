import type { JSX } from "react";
import { useAuth } from "../auth/useAuth";
import { Navigate } from "react-router";
export function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
