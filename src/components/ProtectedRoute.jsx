import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/useAuth';

export default function ProtectedRoute({
  children,
  allowedRoles,
  redirectTo = '/login',
}) {
  const { user, role, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-sm font-medium text-slate-500">
          Vérification de l&apos;accès en cours...
        </div>
      </div>
    );
  }

  const isAuthenticated = Boolean(user && role);
  const hasAllowedRole =
    !allowedRoles || (role && allowedRoles.includes(role));

  if (!isAuthenticated || !hasAllowedRole) {
    return (
      <Navigate
        to={redirectTo}
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return children;
}
