import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import SupportLayout from './components/layout/SupportLayout';
import SupportLogin from './pages/auth/SupportLogin';
import SupportDashboard from './pages/dashboard/SupportDashboard';
import CustomerOrders from './pages/orders/CustomerOrders';
import TicketList from './pages/tickets/TicketList';
import TicketDetails from './pages/tickets/TicketDetails';
import RefundReplacement from './pages/tickets/RefundReplacement';
import ChatCallSupport from './pages/communication/ChatCallSupport';
import SupportProfile from './pages/profile/SupportProfile';

const SupportRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<SupportLogin />} />
      
      <Route path="/" element={<SupportLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<SupportDashboard />} />
        <Route path="orders" element={<CustomerOrders />} />
        <Route path="tickets" element={<TicketList />} />
        <Route path="tickets/:id" element={<TicketDetails />} />
        <Route path="refunds" element={<RefundReplacement />} />
        <Route path="chat" element={<ChatCallSupport />} />
        <Route path="profile" element={<SupportProfile />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default SupportRoutes;