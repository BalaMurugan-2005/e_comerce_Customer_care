import React from 'react';

const StatusBadge = ({ status }) => {
  const statusConfig = {
    open: {
      label: 'Open',
      color: 'bg-blue-100 text-blue-800 border-blue-200'
    },
    in_progress: {
      label: 'In Progress',
      color: 'bg-amber-100 text-amber-800 border-amber-200'
    },
    escalated: {
      label: 'Escalated',
      color: 'bg-red-100 text-red-800 border-red-200'
    },
    resolved: {
      label: 'Resolved',
      color: 'bg-green-100 text-green-800 border-green-200'
    },
    closed: {
      label: 'Closed',
      color: 'bg-gray-100 text-gray-800 border-gray-200'
    }
  };

  const config = statusConfig[status] || statusConfig.open;

  return (
    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${config.color}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;