import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { type ReactNode } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import ExecutiveDashboard from './pages/ExecutiveDashboard';
import AIDiscovery from './pages/AIDiscovery';
import AssetMonitoring from './pages/AssetMonitoring';
import Rules from './pages/Rules';
import Agents from './pages/Agents';
import Models from './pages/Models';
import MCPServers from './pages/MCPServers';
import SecurityCenter from './pages/SecurityCenter';
import Governance from './pages/Governance';
import CostAnalytics from './pages/CostAnalytics';
import Organizations from './pages/Organizations';
import Settings from './pages/Settings';
import UserManagement from './pages/UserManagement';
import License from './pages/License';

/** Redirect to /login if not authenticated */
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

/** Redirect to /dashboard if user lacks permission for this route key */
const RoleGuard = ({ permKey, children }: { permKey: string; children: ReactNode }) => {
  const { hasPermission } = useAuth();
  if (!hasPermission(permKey)) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
};

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LandingPage />}
      />
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />}
      />

      {/* Protected shell */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<ExecutiveDashboard />} />

        <Route path="discovery" element={<RoleGuard permKey="discovery"><AIDiscovery /></RoleGuard>} />
        <Route path="monitoring" element={<RoleGuard permKey="monitoring"><AssetMonitoring /></RoleGuard>} />
        <Route path="rules"      element={<RoleGuard permKey="rules"><Rules /></RoleGuard>} />
        <Route path="agents"    element={<RoleGuard permKey="agents"><Agents /></RoleGuard>} />
        <Route path="models"    element={<RoleGuard permKey="models"><Models /></RoleGuard>} />
        <Route path="mcp"       element={<RoleGuard permKey="mcp"><MCPServers /></RoleGuard>} />

        <Route path="security"      element={<RoleGuard permKey="security"><SecurityCenter /></RoleGuard>} />
        <Route path="governance"    element={<RoleGuard permKey="governance"><Governance /></RoleGuard>} />
        <Route path="cost"          element={<RoleGuard permKey="cost"><CostAnalytics /></RoleGuard>} />
        <Route path="organizations" element={<RoleGuard permKey="organizations"><Organizations /></RoleGuard>} />
        <Route path="settings"      element={<RoleGuard permKey="settings"><Settings /></RoleGuard>} />

        {/* Admin only */}
        <Route path="users"   element={<RoleGuard permKey="users"><UserManagement /></RoleGuard>} />
        <Route path="license" element={<RoleGuard permKey="license"><License /></RoleGuard>} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
