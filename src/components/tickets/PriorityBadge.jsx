import React from 'react';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

const PriorityBadge = ({ priority }) => {
  const priorityConfig = {
    high: {
      label: 'High',
      color: 'bg-red-100 text-red-800 border-red-200',
      icon: AlertTriangle
    },
    medium: {
      label: 'Medium',
      color: 'bg-amber-100 text-amber-800 border-amber-200',
      icon: AlertCircle
    },
    low: {
      label: 'Low',
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      icon: Info
    }
  };

  const config = priorityConfig[priority] || priorityConfig.low;
  const Icon = config.icon;

  return (
    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${config.color} flex items-center gap-1.5`}>
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
};

export default PriorityBadge;