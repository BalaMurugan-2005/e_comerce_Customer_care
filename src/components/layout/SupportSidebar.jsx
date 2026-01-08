import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  ShoppingCart,
  MessageSquare,
  Settings,
  LogOut,
  Users,
  RefreshCw
} from 'lucide-react';

const SupportSidebar = ({ onLogout }) => {
  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/tickets', icon: FileText, label: 'Tickets' },
    { path: '/orders', icon: ShoppingCart, label: 'Orders' },
    { path: '/refunds', icon: RefreshCw, label: 'Refunds & Replacements' },
    { path: '/chat', icon: MessageSquare, label: 'Chat Support' },
    { path: '/profile', icon: Settings, label: 'Profile & Settings' },
  ];

  return (
    <div className="flex flex-col w-64 bg-white border-r border-gray-200 h-screen">
      <div className="p-6">
        <h1 className="text-xl font-bold text-gray-800">
          <span className="text-indigo-600">Support</span> Console
        </h1>
        <p className="text-sm text-gray-500 mt-1">Agent Dashboard</p>
      </div>

      <nav className="flex-1 px-4">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${isActive
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            <span className="text-sm text-gray-600">Online Status</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">All systems operational</p>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={onLogout}
          className="flex items-center w-full px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default SupportSidebar;