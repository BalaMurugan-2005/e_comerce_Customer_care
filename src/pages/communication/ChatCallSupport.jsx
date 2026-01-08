import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Phone, 
  Video, 
  MessageSquare, 
  Clock, 
  CheckCircle,
  XCircle,
  User,
  MoreVertical
} from 'lucide-react';
import Button from '../../components/common/Button';
import ChatBox from '../../components/chat/ChatBox';

const ChatCallSupport = () => {
  const [activeChat, setActiveChat] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [chats, setChats] = useState([]);

  const mockChats = [
    {
      id: 1,
      customer: {
        name: 'John Doe',
        email: 'john@example.com',
        lastSeen: '2 minutes ago',
        status: 'online'
      },
      lastMessage: 'Is there any update on my order?',
      timestamp: '10:30 AM',
      unread: 3,
      orderId: 'ORD-789012',
      status: 'active'
    },
    {
      id: 2,
      customer: {
        name: 'Emma Wilson',
        email: 'emma@example.com',
        lastSeen: '5 minutes ago',
        status: 'online'
      },
      lastMessage: 'Thank you for your help!',
      timestamp: 'Yesterday',
      unread: 0,
      orderId: 'ORD-789013',
      status: 'resolved'
    },
    {
      id: 3,
      customer: {
        name: 'Robert Chen',
        email: 'robert@example.com',
        lastSeen: '1 hour ago',
        status: 'away'
      },
      lastMessage: 'The product is not working properly',
      timestamp: '2 days ago',
      unread: 1,
      orderId: 'ORD-789014',
      status: 'pending'
    },
    {
      id: 4,
      customer: {
        name: 'Lisa Park',
        email: 'lisa@example.com',
        lastSeen: 'Online',
        status: 'online'
      },
      lastMessage: 'Can you help me with a refund?',
      timestamp: 'Just now',
      unread: 0,
      orderId: 'ORD-789015',
      status: 'active'
    }
  ];

  const mockMessages = [
    {
      id: 1,
      text: 'Hi, is there any update on my order?',
      sender: 'customer',
      timestamp: '2024-01-15T10:28:00',
      status: 'read'
    },
    {
      id: 2,
      text: 'Hello John! I can see your order is out for delivery. It should arrive by 5 PM today.',
      sender: 'agent',
      timestamp: '2024-01-15T10:30:00',
      status: 'read'
    },
    {
      id: 3,
      text: 'Thank you for the update! Can you share the tracking link?',
      sender: 'customer',
      timestamp: '2024-01-15T10:32:00',
      status: 'read'
    },
    {
      id: 4,
      text: 'Sure, here\'s the tracking link: [link]. Let me know if you need anything else.',
      sender: 'agent',
      timestamp: '2024-01-15T10:35:00',
      status: 'delivered'
    }
  ];

  useEffect(() => {
    setChats(mockChats);
    setActiveChat(mockChats[0]);
  }, []);

  const filteredChats = chats.filter(chat =>
    chat.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    chat.orderId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-amber-500';
      default: return 'bg-gray-400';
    }
  };

  const getChatStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-blue-600 bg-blue-50';
      case 'resolved': return 'text-green-600 bg-green-50';
      case 'pending': return 'text-amber-600 bg-amber-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const handleSendMessage = (message) => {
    console.log('Sending message:', message);
    // In real app, this would send to backend
  };

  return (
    <div className="h-[calc(100vh-12rem)] flex rounded-lg border border-gray-200 overflow-hidden">
      {/* Left Sidebar - Chat List */}
      <div className="w-80 border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Live Chats</h2>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${activeChat ? 'bg-green-500' : 'bg-gray-400'}`}></span>
              <span className="text-sm text-gray-500">
                {activeChat ? 'Active' : 'Offline'}
              </span>
            </div>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search chats..."
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {filteredChats.map(chat => (
            <div
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                activeChat?.id === chat.id ? 'bg-indigo-50' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(chat.customer.status)}`}></div>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{chat.customer.name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-gray-500">{chat.orderId}</span>
                      <span className={`px-1.5 py-0.5 text-xs rounded-full ${getChatStatusColor(chat.status)}`}>
                        {chat.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <span className="text-xs text-gray-500">{chat.timestamp}</span>
                  {chat.unread > 0 && (
                    <span className="inline-block ml-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
              
              <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
            </div>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-gray-200">
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm">
              <Phone className="w-4 h-4 mr-2" />
              Call Support
            </Button>
            <Button variant="outline" size="sm">
              <Video className="w-4 h-4 mr-2" />
              Video Call
            </Button>
          </div>
        </div>
      </div>

      {/* Right Panel - Active Chat */}
      <div className="flex-1">
        {activeChat ? (
          <ChatBox
            customer={activeChat.customer}
            messages={mockMessages}
            onSendMessage={handleSendMessage}
          />
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No chat selected</h3>
              <p className="text-gray-500">Select a chat from the list to start conversation</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatCallSupport;