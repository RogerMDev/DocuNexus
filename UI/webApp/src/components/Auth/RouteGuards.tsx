import { Navigate, Outlet, useLocation } from "react-router-dom";
import { hasAuthenticatedSession } from "../../utils/authSession";

export const ProtectedRoute = () => {
  const location = useLocation();

  if (!hasAuthenticatedSession()) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export const PublicOnlyRoute = () => {
  if (hasAuthenticatedSession()) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};
