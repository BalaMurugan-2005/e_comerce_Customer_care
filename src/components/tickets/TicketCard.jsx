import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Clock, User, Tag } from 'lucide-react';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import Button from '../common/Button';

const TicketCard = ({ ticket }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSLAColor = (slaStatus) => {
    switch (slaStatus) {
      case 'breached': return 'text-red-600 bg-red-50';
      case 'warning': return 'text-amber-600 bg-amber-50';
      default: return 'text-green-600 bg-green-50';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-semibold text-gray-900">{ticket.subject}</h3>
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
          <p className="text-sm text-gray-600">{ticket.description}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getSLAColor(ticket.slaStatus)}`}>
          {ticket.sla}
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1.5">
            <User className="w-4 h-4" />
            <span>{ticket.customerName}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Tag className="w-4 h-4" />
            <span className="capitalize">{ticket.category}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>{formatDate(ticket.createdAt)}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4" />
            <span>Assigned: {ticket.assignedTo}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link to={`/tickets/${ticket.id}`}>
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </Link>

          {ticket.status === 'open' && (
            <Button size="sm">
              Take Ticket
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketCard;