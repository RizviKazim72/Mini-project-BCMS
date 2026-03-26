import { cn } from '../lib/cn';

/**
 * Container - Responsive wrapper with max-width and padding
 * Used for consistent layout across all pages
 */
const Container = ({ children, className = '', size = 'default' }) => {
  const sizes = {
    sm: 'max-w-2xl',
    default: 'max-w-7xl',
    lg: 'max-w-full',
  };

  return (
    <div className={cn('mx-auto px-4 sm:px-6 lg:px-8', sizes[size], className)}>
      {children}
    </div>
  );
};

export default Container;
