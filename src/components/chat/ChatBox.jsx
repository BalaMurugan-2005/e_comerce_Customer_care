import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Phone, Video, User, Clock, Check, CheckCheck } from 'lucide-react';
import Button from '../common/Button';

const ChatBox = ({ customer, messages: initialMessages, onSendMessage }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(initialMessages);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: message,
        sender: 'agent',
        timestamp: new Date().toISOString(),
        status: 'sent'
      };
      
      setMessages([...messages, newMessage]);
      onSendMessage(newMessage);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-gray-200">
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{customer?.name}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock className="w-3 h-3" />
                <span>Last seen: {customer?.lastSeen || 'Just now'}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Phone className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Video className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              View Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.sender === 'customer' ? '' : 'flex-row-reverse'}`}
          >
            <div className="flex-shrink-0">
              {msg.sender === 'customer' ? (
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
              ) : (
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-indigo-600">A</span>
                </div>
              )}
            </div>
            
            <div className={`max-w-[70%] ${msg.sender === 'customer' ? '' : 'text-right'}`}>
              <div className={`rounded-lg p-3 ${
                msg.sender === 'customer' 
                  ? 'bg-gray-50' 
                  : 'bg-indigo-50'
              }`}>
                <p className="text-sm">{msg.text}</p>
              </div>
              <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-400">
                <span>{formatTime(msg.timestamp)}</span>
                {msg.sender === 'agent' && (
                  msg.status === 'sent' ? (
                    <Check className="w-3 h-3" />
                  ) : msg.status === 'delivered' ? (
                    <CheckCheck className="w-3 h-3" />
                  ) : msg.status === 'read' ? (
                    <CheckCheck className="w-3 h-3 text-blue-500" />
                  ) : null
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex gap-2">
          <button className="p-2 text-gray-500 hover:text-gray-700">
            <Paperclip className="w-5 h-5" />
          </button>
          <div className="flex-1 relative">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              rows="2"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            />
            <div className="absolute right-2 bottom-2 flex items-center gap-2">
              <span className="text-xs text-gray-400">
                {message.length}/1000
              </span>
            </div>
          </div>
          <Button onClick={handleSend} disabled={!message.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex items-center justify-between mt-3 text-sm text-gray-500">
          <div className="flex items-center gap-4">
            <button className="hover:text-gray-700">Templates</button>
            <button className="hover:text-gray-700">Quick Replies</button>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Live chat</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;