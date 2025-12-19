import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ role }) => {
  const { user, admin } = useAuth();
  const isAuthenticated = role === "user" ? !!user : !!admin;

  return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to={role === "user" ? "/user/login" : "/login"} replace />
  );
};

export default ProtectedRoute;
