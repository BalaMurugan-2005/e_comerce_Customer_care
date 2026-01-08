import React, { useState } from 'react';
import { Search, Bell, HelpCircle, Menu } from 'lucide-react';
import Button from '../common/Button';

const SupportHeader = ({ agent, onToggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center flex-1 max-w-2xl">
            <button
              onClick={onToggleSidebar}
              className="p-2 mr-4 rounded-lg hover:bg-gray-100 lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search tickets, orders, or customers..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4 ml-6">
            <button className="p-2 text-gray-500 hover:text-gray-700 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            
            <button className="p-2 text-gray-500 hover:text-gray-700">
              <HelpCircle className="w-5 h-5" />
            </button>
            
            <div className="flex items-center space-x-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">{agent?.name}</p>
                <p className="text-xs text-gray-500">{agent?.role}</p>
              </div>
              <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-semibold">
                {agent?.avatar || agent?.name?.charAt(0)}
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              <span className="text-sm text-gray-600">Available</span>
            </div>
            <div className="text-sm text-gray-500">
              Assigned: <span className="font-medium">{agent?.ticketsAssigned || 0} tickets</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button size="sm" variant="outline">
              Pause Queue
            </Button>
            <Button size="sm">
              Take Next Ticket
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default SupportHeader;