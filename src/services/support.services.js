import { 
  mockTickets, 
  mockOrders, 
  mockAgents, 
  mockConversations,
  dashboardStats,
  ticketCategories 
} from './mockData';

export const supportServices = {
  // Auth services
  login: (email, password) => {
    const agent = mockAgents.find(a => a.email === email);
    if (agent) {
      localStorage.setItem('supportAgent', JSON.stringify(agent));
      return Promise.resolve(agent);
    }
    return Promise.reject(new Error('Invalid credentials'));
  },

  logout: () => {
    localStorage.removeItem('supportAgent');
    return Promise.resolve();
  },

  getCurrentAgent: () => {
    const agent = localStorage.getItem('supportAgent');
    return agent ? JSON.parse(agent) : null;
  },

  // Ticket services
  getTickets: (filters = {}) => {
    let filteredTickets = [...mockTickets];
    
    if (filters.status) {
      filteredTickets = filteredTickets.filter(ticket => ticket.status === filters.status);
    }
    
    if (filters.priority) {
      filteredTickets = filteredTickets.filter(ticket => ticket.priority === filters.priority);
    }
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredTickets = filteredTickets.filter(ticket =>
        ticket.id.toLowerCase().includes(searchLower) ||
        ticket.customerName.toLowerCase().includes(searchLower) ||
        ticket.subject.toLowerCase().includes(searchLower)
      );
    }
    
    return Promise.resolve(filteredTickets);
  },

  getTicketById: (id) => {
    const ticket = mockTickets.find(t => t.id === id);
    const conversation = mockConversations.find(c => c.ticketId === id);
    return Promise.resolve({
      ...ticket,
      conversation: conversation?.messages || []
    });
  },

  updateTicketStatus: (ticketId, status) => {
    console.log(`Updating ticket ${ticketId} status to ${status}`);
    return Promise.resolve({ success: true, ticketId, status });
  },

  addInternalNote: (ticketId, note) => {
    console.log(`Adding internal note to ticket ${ticketId}: ${note}`);
    return Promise.resolve({ success: true, ticketId, note });
  },

  escalateToAdmin: (ticketId, reason) => {
    console.log(`Escalating ticket ${ticketId} to admin. Reason: ${reason}`);
    return Promise.resolve({ success: true, ticketId, escalated: true });
  },

  // Order services
  getOrders: (search = '') => {
    if (!search) return Promise.resolve(mockOrders);
    
    const searchLower = search.toLowerCase();
    const filteredOrders = mockOrders.filter(order =>
      order.id.toLowerCase().includes(searchLower) ||
      order.customerName.toLowerCase().includes(searchLower) ||
      order.customerEmail.toLowerCase().includes(searchLower)
    );
    
    return Promise.resolve(filteredOrders);
  },

  getOrderById: (id) => {
    const order = mockOrders.find(o => o.id === id);
    return Promise.resolve(order);
  },

  // Dashboard services
  getDashboardStats: () => {
    return Promise.resolve(dashboardStats);
  },

  getTicketCategories: () => {
    return Promise.resolve(ticketCategories);
  },

  // Refund/Replacement services
  initiateRefund: (orderId, amount, reason) => {
    console.log(`Initiating refund for order ${orderId}: $${amount} - ${reason}`);
    return Promise.resolve({ 
      success: true, 
      refundId: `REF-${Date.now()}`, 
      orderId, 
      amount 
    });
  },

  requestReplacement: (orderId, itemId, reason) => {
    console.log(`Requesting replacement for order ${orderId}, item ${itemId}: ${reason}`);
    return Promise.resolve({ 
      success: true, 
      replacementId: `REP-${Date.now()}`, 
      orderId, 
      itemId 
    });
  },

  // Chat services
  getConversation: (ticketId) => {
    const conversation = mockConversations.find(c => c.ticketId === ticketId);
    return Promise.resolve(conversation?.messages || []);
  },

  sendMessage: (ticketId, message) => {
    console.log(`Sending message to ticket ${ticketId}: ${message.text}`);
    return Promise.resolve({ success: true, message: { ...message, id: Date.now() } });
  }
};