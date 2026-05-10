import { cn } from '../lib/utils';

interface StatusBadgeProps {
  status: 'pending' | 'in_progress' | 'resolved' | 'active' | 'inactive' | 'waiting' | 'error';
  label?: string;
}

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  const statusConfig = {
    pending: { bg: 'bg-yellow-100', text: 'text-yellow-700', dot: 'bg-yellow-500', label: label || 'En attente' },
    in_progress: { bg: 'bg-blue-100', text: 'text-blue-700', dot: 'bg-blue-500', label: label || 'En cours' },
    resolved: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500', label: label || 'Résolu' },
    active: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500', label: label || 'Active' },
    inactive: { bg: 'bg-gray-100', text: 'text-gray-700', dot: 'bg-gray-500', label: label || 'Inactive' },
    waiting: { bg: 'bg-yellow-100', text: 'text-yellow-700', dot: 'bg-yellow-500', label: label || 'En attente' },
    error: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500', label: label || 'Erreur' }
  };

  const config = statusConfig[status];

  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium",
      config.bg,
      config.text
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full", config.dot)} />
      {config.label}
    </span>
  );
}
