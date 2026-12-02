import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Register from './pages/Register';
import ClientDashboard from './pages/ClientDashboard';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import VendeurInscrip from './pages/VendeurInscrip';
import VendeurDashboard from './pages/VendeurDashboard';
import ProduitDetail from './pages/ProduitDetail';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/VendeurInscrip" element={<VendeurInscrip />} />
          <Route path="/vendeur-inscription" element={<VendeurInscrip />} />
          <Route path="/produit/:id" element={<ProduitDetail />} />

          <Route
            path="/client"
            element={
              <ProtectedRoute allowedRoles={['client']} redirectTo="/login">
                <ClientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/vendeur"
            element={
              <ProtectedRoute allowedRoles={['vendeur']} redirectTo="/login">
                <VendeurDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute
                allowedRoles={['admin', 'super_admin']}
                redirectTo="/login"
              >
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/super-admin"
            element={
              <ProtectedRoute
                allowedRoles={['super_admin']}
                redirectTo="/login"
              >
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}