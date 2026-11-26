import { useAuth } from "../context/AuthContext";
import { Navigate, useLocation } from "react-router";
import type { ReactNode } from "react";

const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const { currentUser, loading } = useAuth();

  if (loading) {
    return <div>Loading..</div>;
  }
  if (currentUser) {
    return children;
  }

  return <Navigate to="/login" state={{ from: location.pathname }} replace />;
};

export default PrivateRoute;
