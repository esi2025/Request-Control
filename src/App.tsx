/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useContext, ReactNode } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import LoginPage from './components/LoginPage';
import RequesterDashboard from './components/RequesterDashboard';
import ApproverDashboard from './components/ApproverDashboard';
import InventoryManagerDashboard from './components/InventoryManagerDashboard';

type UserRole = 'Requester' | 'Approver' | 'Inventory Manager' | null;

function ProtectedRoute({ children, allowedRoles }: { children: ReactNode; allowedRoles: UserRole[] }) {
  const { userRole } = useContext(AuthContext);

  if (!userRole || !allowedRoles.includes(userRole)) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function AuthRedirect() {
  const { userRole } = useContext(AuthContext);

  if (!userRole) return <Navigate to="/login" replace />;

  switch (userRole) {
    case 'Requester':
      return <Navigate to="/requester-dashboard" replace />;
    case 'Approver':
      return <Navigate to="/approver-dashboard" replace />;
    case 'Inventory Manager':
      return <Navigate to="/inventory-dashboard" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/requester-dashboard"
            element={
              <ProtectedRoute allowedRoles={['Requester']}>
                <RequesterDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/approver-dashboard"
            element={
              <ProtectedRoute allowedRoles={['Approver']}>
                <ApproverDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/inventory-dashboard"
            element={
              <ProtectedRoute allowedRoles={['Inventory Manager']}>
                <InventoryManagerDashboard />
              </ProtectedRoute>
            }
          />
          {/* Redirect based on role after login */}
          <Route
            path="/"
            element={
              <AuthRedirect />
            }
          />
          {/* Default redirect to login if no specific path is matched */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

