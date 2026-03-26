/**
 * Shared status formatters used across citizen and admin flows.
 */
export const formatStatusLabel = (status = '') =>
  status ? `${status.charAt(0).toUpperCase()}${status.slice(1)}` : 'Unknown';

export const getApplicationStatusClass = (status) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-900/30 text-yellow-300 border-yellow-700';
    case 'approved':
      return 'bg-emerald-900/30 text-emerald-300 border-emerald-700';
    case 'rejected':
      return 'bg-red-900/30 text-red-300 border-red-700';
    default:
      return 'bg-slate-700 text-slate-200 border-slate-600';
  }
};

export const getAdminApplicationStatusClass = (status) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50';
    case 'approved':
      return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50';
    case 'rejected':
      return 'bg-red-500/20 text-red-300 border-red-500/50';
    default:
      return 'bg-slate-700/50 text-slate-300 border-slate-600/50';
  }
};
