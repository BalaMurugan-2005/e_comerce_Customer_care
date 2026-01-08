import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSupportAuth } from '../../hooks/useSupportAuth';
import SupportSidebar from './SupportSidebar';
import SupportHeader from './SupportHeader';

const SupportLayout = () => {
  const { agent, logout, loading } = useSupportAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!agent) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen">
        {/* Sidebar for desktop */}
        <div className={`hidden lg:block ${sidebarOpen ? 'w-64' : 'w-0'}`}>
          {sidebarOpen && <SupportSidebar onLogout={logout} />}
        </div>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)}></div>
            <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
              <SupportSidebar onLogout={logout} />
            </div>
          </div>
        )}

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <SupportHeader
            agent={agent}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          />

          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default SupportLayout;