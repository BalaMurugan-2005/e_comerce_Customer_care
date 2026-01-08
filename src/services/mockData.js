export const mockAgents = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex@support.com",
    role: "Senior Support Agent",
    status: "available",
    avatar: "AJ",
    ticketsAssigned: 12,
    avgResolutionTime: "15m",
    joinedDate: "2023-01-15"
  },
  {
    id: 2,
    name: "Sarah Miller",
    email: "sarah@support.com",
    role: "Team Lead",
    status: "available",
    avatar: "SM",
    ticketsAssigned: 8,
    avgResolutionTime: "10m",
    joinedDate: "2022-08-22"
  }
];

export const mockTickets = [
  {
    id: "TKT-001",
    subject: "Order Not Delivered",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    priority: "high",
    status: "open",
    category: "delivery",
    assignedTo: "Alex Johnson",
    createdAt: "2024-01-15T10:30:00",
    lastUpdated: "2024-01-15T11:45:00",
    sla: "4 hours",
    slaStatus: "warning",
    orderId: "ORD-789012",
    description: "Order was supposed to be delivered yesterday but still shows 'in transit'."
  },
  {
    id: "TKT-002",
    subject: "Wrong Item Received",
    customerName: "Emma Wilson",
    customerEmail: "emma@example.com",
    priority: "medium",
    status: "in_progress",
    category: "replacement",
    assignedTo: "Sarah Miller",
    createdAt: "2024-01-14T14:20:00",
    lastUpdated: "2024-01-15T09:15:00",
    sla: "24 hours",
    slaStatus: "normal",
    orderId: "ORD-789013",
    description: "Received blue shirt instead of red. Need replacement."
  },
  {
    id: "TKT-003",
    subject: "Refund Not Processed",
    customerName: "Robert Chen",
    customerEmail: "robert@example.com",
    priority: "high",
    status: "escalated",
    category: "refund",
    assignedTo: "Admin",
    createdAt: "2024-01-13T09:45:00",
    lastUpdated: "2024-01-15T10:30:00",
    sla: "48 hours",
    slaStatus: "breached",
    orderId: "ORD-789014",
    description: "Refund initiated 3 days ago but still pending."
  },
  {
    id: "TKT-004",
    subject: "Product Quality Issue",
    customerName: "Lisa Park",
    customerEmail: "lisa@example.com",
    priority: "low",
    status: "resolved",
    category: "quality",
    assignedTo: "Alex Johnson",
    createdAt: "2024-01-12T16:10:00",
    lastUpdated: "2024-01-14T14:30:00",
    sla: "72 hours",
    slaStatus: "normal",
    orderId: "ORD-789015",
    description: "Product stopped working after 2 days of use."
  }
];

export const mockOrders = [
  {
    id: "ORD-789012",
    customerName: "John Doe",
    customerEmail: "john@example.com",
    customerPhone: "+1-555-0123",
    orderDate: "2024-01-10",
    totalAmount: 149.99,
    status: "delivered",
    paymentMethod: "Credit Card",
    items: [
      { id: 1, name: "Wireless Headphones", quantity: 1, price: 99.99 },
      { id: 2, name: "Phone Case", quantity: 2, price: 25.00 }
    ],
    shippingAddress: "123 Main St, New York, NY 10001",
    trackingId: "TRK-567890",
    deliveryDate: "2024-01-14",
    refundStatus: "none",
    replacementStatus: "none"
  },
  {
    id: "ORD-789013",
    customerName: "Emma Wilson",
    customerEmail: "emma@example.com",
    customerPhone: "+1-555-0124",
    orderDate: "2024-01-11",
    totalAmount: 89.50,
    status: "delivered",
    paymentMethod: "PayPal",
    items: [
      { id: 3, name: "Cotton T-Shirt", quantity: 1, price: 29.99 },
      { id: 4, name: "Jeans", quantity: 1, price: 59.51 }
    ],
    shippingAddress: "456 Oak Ave, Los Angeles, CA 90001",
    trackingId: "TRK-567891",
    deliveryDate: "2024-01-15",
    refundStatus: "pending",
    replacementStatus: "requested"
  }
];

export const mockConversations = [
  {
    id: 1,
    ticketId: "TKT-001",
    messages: [
      {
        id: 1,
        sender: "customer",
        text: "Hi, my order hasn't been delivered yet. It was supposed to arrive yesterday.",
        timestamp: "2024-01-15T10:30:00",
        attachments: []
      },
      {
        id: 2,
        sender: "agent",
        text: "Hello John, I've checked your order status. It seems there's a delay in delivery. Let me contact the logistics partner.",
        timestamp: "2024-01-15T10:45:00",
        attachments: []
      },
      {
        id: 3,
        sender: "agent",
        text: "Internal Note: Need to follow up with logistics team - Delivery delayed due to weather conditions.",
        timestamp: "2024-01-15T10:47:00",
        attachments: [],
        isInternal: true
      }
    ]
  }
];

export const dashboardStats = {
  totalTickets: 156,
  openTickets: 24,
  escalatedTickets: 8,
  resolvedToday: 42,
  avgResolutionTime: "18m",
  customerSatisfaction: 92.5,
  responseTime: "4m"
};

export const ticketCategories = [
  { id: "delivery", name: "Delivery Issues", count: 45 },
  { id: "refund", name: "Refund Requests", count: 32 },
  { id: "replacement", name: "Replacements", count: 28 },
  { id: "quality", name: "Product Quality", count: 25 },
  { id: "payment", name: "Payment Issues", count: 18 },
  { id: "account", name: "Account Issues", count: 8 }
];