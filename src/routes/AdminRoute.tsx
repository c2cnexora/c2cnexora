import { Navigate } from "react-router-dom";
import { getStoredUser, isAuthenticated } from "../utils/auth";

export default function AdminRoute({ children }: { children: JSX.Element }) {
  const user = getStoredUser();

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
