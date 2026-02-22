import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const email = localStorage.getItem("email");
  const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

  // ❌ Not logged in
  if (!email) {
    return <Navigate to="/login" replace />;
  }

  const isAdmin = email === ADMIN_EMAIL;

  // ❌ Non-admin trying to access admin route
  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  // ✅ Allowed
  return children;
}

