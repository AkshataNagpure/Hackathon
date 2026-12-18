
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ allowedRoles }) {
  const { user } = useAuth();

  // User is not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // User does not have permission
  if (!allowedRoles.includes(user.role)) {
    if (user.role === "CITIZEN") {
      return <Navigate to="/citizen" replace />;
    }

    if (user.role === "ADMIN") {
      return <Navigate to="/admin" replace />;
    }

    if (user.role === "WORKER") {
      return <Navigate to="/worker" replace />;
    }
  }

  return <Outlet />;
}

export default ProtectedRoute;
