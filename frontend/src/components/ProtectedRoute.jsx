import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, requireAdminRole = false }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="mindcare-container py-16 text-center">
        <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-lavender-200 border-t-lavender-600" />
        <p className="mt-3 text-sm text-slate-500">Verifying secure session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  if (requireAdminRole && !isAdmin) {
    return (
      <div className="mindcare-container py-16">
        <div className="glass-card mx-auto max-w-md p-8 text-center">
          <h2 className="text-lg font-bold text-slate-900">Administrator Access Only</h2>
          <p className="mt-2 text-sm text-slate-600">
            Your account does not have administrator permissions to view this dashboard.
          </p>
        </div>
      </div>
    );
  }

  return children;
}
