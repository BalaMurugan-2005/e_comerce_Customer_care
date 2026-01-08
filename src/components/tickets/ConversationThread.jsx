import React, { useState } from 'react';
import { Send, Paperclip, User, Shield } from 'lucide-react';
import Button from '../common/Button';

const ConversationThread = ({ messages, onSendMessage, onAddInternalNote }) => {
  const [newMessage, setNewMessage] = useState('');
  const [newInternalNote, setNewInternalNote] = useState('');
  const [activeTab, setActiveTab] = useState('customer');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      onSendMessage({
        text: newMessage,
        sender: 'agent',
        timestamp: new Date().toISOString()
      });
      setNewMessage('');
    }
  };

  const handleAddInternalNote = () => {
    if (newInternalNote.trim()) {
      onAddInternalNote({
        text: newInternalNote,
        sender: 'agent',
        timestamp: new Date().toISOString(),
        isInternal: true
      });
      setNewInternalNote('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('customer')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'customer'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Customer Conversation
          </button>
          <button
            onClick={() => setActiveTab('internal')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'internal'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Internal Notes
          </button>
        </nav>
      </div>

      {/* Messages */}
      <div className="space-y-4 max-h-[400px] overflow-y-auto p-2">
        {messages
          .filter(msg => 
            activeTab === 'customer' ? !msg.isInternal : msg.isInternal
          )
          .map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.sender === 'customer' ? '' : 'flex-row-reverse'
              }`}
            >
              <div className="flex-shrink-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.isInternal 
                    ? 'bg-purple-100 text-purple-600' 
                    : message.sender === 'customer'
                    ? 'bg-gray-100 text-gray-600'
                    : 'bg-indigo-100 text-indigo-600'
                }`}>
                  {message.isInternal ? (
                    <Shield className="w-4 h-4" />
                  ) : message.sender === 'customer' ? (
                    <User className="w-4 h-4" />
                  ) : (
                    'A'
                  )}
                </div>
              </div>
              
              <div className={`flex-1 ${message.sender === 'customer' ? '' : 'text-right'}`}>
                <div className={`rounded-lg p-4 ${
                  message.isInternal
                    ? 'bg-purple-50 border border-purple-100'
                    : message.sender === 'customer'
                    ? 'bg-gray-50'
                    : 'bg-indigo-50'
                }`}>
                  <p className="text-sm">{message.text}</p>
                  {message.attachments && message.attachments.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {message.attachments.map((attachment, idx) => (
                        <a
                          key={idx}
                          href="#"
                          className="inline-flex items-center text-xs text-gray-500 hover:text-gray-700"
                        >
                          <Paperclip className="w-3 h-3 mr-1" />
                          {attachment.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(message.timestamp).toLocaleString()}
                  {message.isInternal && ' • Internal Note'}
                </p>
              </div>
            </div>
          ))}
      </div>

      {/* Input Area */}
      <div className="space-y-4">
        {activeTab === 'customer' ? (
          <>
            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your response to the customer..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <Button onClick={handleSendMessage}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1 hover:text-gray-700">
                  <Paperclip className="w-4 h-4" />
                  Attach file
                </button>
                <button className="flex items-center gap-1 hover:text-gray-700">
                  Templates
                </button>
              </div>
              <button
                onClick={() => setActiveTab('internal')}
                className="text-indigo-600 hover:text-indigo-700 font-medium"
              >
                + Add internal note
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-3">
            <textarea
              value={newInternalNote}
              onChange={(e) => setNewInternalNote(e.target.value)}
              placeholder="Add internal notes for other agents..."
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setActiveTab('customer')}>
                Cancel
              </Button>
              <Button onClick={handleAddInternalNote}>
                Add Note
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationThread;