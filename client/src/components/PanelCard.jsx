import { cn } from '../lib/cn';

/**
 * Shared dark panel container for list and detail cards.
 */
const PanelCard = ({ className, children }) => {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-700 overflow-hidden bg-slate-800',
        className
      )}
    >
      {children}
    </div>
  );
};

export default PanelCard;
