import React, { useState } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Buyers from './pages/Buyers';
import Inventory from './pages/Inventory';
import Prescriptions from './pages/Prescriptions';
import Billing from './pages/Billing';
import Reports from './pages/Reports';
import Suppliers from './pages/Suppliers';
import Orders from './pages/Orders';
import Users from './pages/Users';
import SettingsPage from './pages/Settings';
import AuditLogs from './pages/AuditLogs';

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar with Mobile Drawer State */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area (ml-0 on mobile, ml-64 on desktop) */}
      <main className="ml-0 md:ml-64 flex-1 p-3 sm:p-6 min-h-screen flex flex-col w-full max-w-full overflow-x-hidden">
        {/* Sticky Top Header */}
        <TopHeader
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* Dynamic Page Views */}
        <div className="flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<Landing />} />

      {/* Public Login Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Shared Routes (Admin & Receptionist) */}
      <Route element={<ProtectedRoute allowedRoles={['admin', 'receptionist']} />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/buyers" element={<Buyers />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/prescriptions" element={<Prescriptions />} />
          <Route path="/billing" element={<Billing />} />
        </Route>
      </Route>

      {/* Protected Admin Only Routes */}
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route element={<Layout />}>
          <Route path="/reports" element={<Reports />} />
          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/users" element={<Users />} />
          <Route path="/audit" element={<AuditLogs />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Route>

      {/* Fallback Redirect */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;
