import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MessageSquare,
  Clock,
  User,
  Package,
  AlertCircle,
  Download,
  Share2,
  MoreVertical,
  CheckCircle,
  AlertTriangle,
  Users
} from 'lucide-react';
import Button from '../../components/common/Button';
import StatusBadge from '../../components/tickets/StatusBadge';
import PriorityBadge from '../../components/tickets/PriorityBadge';
import ConversationThread from '../../components/tickets/ConversationThread';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Modal from '../../components/common/Modal';
import { supportServices } from '../../services/support.services';

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [conversation, setConversation] = useState([]);
  const [showEscalateModal, setShowEscalateModal] = useState(false);
  const [showCloseModal, setShowCloseModal] = useState(false);
  const [escalateReason, setEscalateReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchTicketDetails();
  }, [id]);

  const fetchTicketDetails = async () => {
    setLoading(true);
    try {
      const [ticketData, conversationData] = await Promise.all([
        supportServices.getTicketById(id),
        supportServices.getConversation(id)
      ]);

      setTicket(ticketData);
      setConversation(conversationData);
    } catch (error) {
      console.error('Error fetching ticket details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    setActionLoading(true);
    try {
      await supportServices.updateTicketStatus(id, newStatus);
      setTicket({ ...ticket, status: newStatus });
    } catch (error) {
      console.error('Error updating status:', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleEscalate = async () => {
    if (!escalateReason.trim()) return;

    setActionLoading(true);
    try {
      await supportServices.escalateToAdmin(id, escalateReason);
      setTicket({ ...ticket, status: 'escalated', assignedTo: 'Admin' });
      setShowEscalateModal(false);
      setEscalateReason('');
    } catch (error) {
      console.error('Error escalating ticket:', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleCloseTicket = async () => {
    setActionLoading(true);
    try {
      await supportServices.updateTicketStatus(id, 'resolved');
      setTicket({ ...ticket, status: 'resolved' });
      setShowCloseModal(false);
    } catch (error) {
      console.error('Error closing ticket:', error);
    } finally {
      setActionLoading(false);
    }
  };

  const handleSendMessage = async (message) => {
    try {
      await supportServices.sendMessage(id, message);
      setConversation([...conversation, message]);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleAddInternalNote = async (note) => {
    try {
      await supportServices.addInternalNote(id, note.text);
      setConversation([...conversation, note]);
    } catch (error) {
      console.error('Error adding internal note:', error);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-32 mb-6"></div>
          <div className="h-64 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Ticket not found</h3>
        <Button variant="outline" onClick={() => navigate('/tickets')}>
          Back to Tickets
        </Button>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/tickets')}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Tickets
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{ticket.subject}</h1>
            <p className="text-gray-600">Ticket ID: {ticket.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
          <button className="p-2 text-gray-500 hover:text-gray-700">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Ticket Info */}
        <div className="lg:col-span-1 space-y-6">
          {/* Ticket Summary */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Ticket Summary</h3>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500">Status</label>
                <div className="mt-1">
                  <StatusBadge status={ticket.status} />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-500">Priority</label>
                <div className="mt-1">
                  <PriorityBadge priority={ticket.priority} />
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-500">Category</label>
                <p className="mt-1 text-sm font-medium text-gray-900 capitalize">
                  {ticket.category}
                </p>
              </div>

              <div>
                <label className="text-sm text-gray-500">Assigned To</label>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-indigo-600">
                      {ticket.assignedTo?.charAt(0)}
                    </span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {ticket.assignedTo}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-500">SLA</label>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm font-medium text-gray-900">
                    {ticket.sla}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded-full ${ticket.slaStatus === 'breached'
                      ? 'bg-red-100 text-red-800'
                      : ticket.slaStatus === 'warning'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-green-100 text-green-800'
                    }`}>
                    {ticket.slaStatus}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-4 h-4" />
              Customer Information
            </h3>

            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="text-sm font-medium text-gray-900">
                  {ticket.customerName}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-900">
                  {ticket.customerEmail}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Order Reference</p>
                <div className="flex items-center gap-2 mt-1">
                  <Package className="w-4 h-4 text-gray-400" />
                  <a
                    href={`/orders/${ticket.orderId}`}
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    {ticket.orderId}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Ticket Actions</h3>

            <div className="space-y-3">
              {ticket.status !== 'in_progress' && ticket.status !== 'escalated' && (
                <Button
                  fullWidth
                  onClick={() => handleStatusChange('in_progress')}
                  loading={actionLoading}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Take Ticket
                </Button>
              )}

              {ticket.status !== 'escalated' && (
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowEscalateModal(true)}
                >
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  Escalate to Admin
                </Button>
              )}

              {ticket.status !== 'resolved' && ticket.status !== 'closed' && (
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowCloseModal(true)}
                >
                  Resolve Ticket
                </Button>
              )}

              <Button variant="ghost" fullWidth>
                <Users className="w-4 h-4 mr-2" />
                Transfer to Agent
              </Button>
            </div>
          </div>
        </div>

        {/* Right Column - Conversation */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Customer Complaint</h3>
              <p className="text-gray-600">{ticket.description}</p>
              <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  Created: {formatDate(ticket.createdAt)}
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4" />
                  Last updated: {formatDate(ticket.lastUpdated)}
                </div>
              </div>
            </div>

            <ConversationThread
              messages={conversation}
              onSendMessage={handleSendMessage}
              onAddInternalNote={handleAddInternalNote}
            />
          </div>
        </div>
      </div>

      {/* Escalate Modal */}
      <Modal
        isOpen={showEscalateModal}
        onClose={() => setShowEscalateModal(false)}
        title="Escalate Ticket to Admin"
        size="md"
        footer={
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setShowEscalateModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleEscalate}
              loading={actionLoading}
            >
              Escalate
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            This ticket will be escalated to the admin team for review. Please provide a reason for escalation.
          </p>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reason for Escalation
            </label>
            <textarea
              value={escalateReason}
              onChange={(e) => setEscalateReason(e.target.value)}
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Explain why this ticket needs admin attention..."
            />
          </div>
        </div>
      </Modal>

      {/* Close Ticket Modal */}
      <ConfirmDialog
        isOpen={showCloseModal}
        onClose={() => setShowCloseModal(false)}
        onConfirm={handleCloseTicket}
        title="Resolve Ticket"
        message="Are you sure you want to mark this ticket as resolved? This action cannot be undone."
        confirmText="Mark as Resolved"
        cancelText="Cancel"
        variant="success"
        loading={actionLoading}
      />
    </div>
  );
};

export default TicketDetails;