import { cn } from '../lib/cn';
import { COLORS, RADIUS } from '../constants/design';

/**
 * Button Component - Reusable across the application
 * Variants: primary, secondary, outline, ghost
 * Sizes: sm, md, lg
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  href,
  isLoading = false,
  className: propsClassName,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-gradient-to-r from-sky-500 to-cyan-500 text-white hover:from-sky-400 hover:to-cyan-400 focus:ring-sky-500 shadow-md shadow-sky-900/40 hover:shadow-lg',
    secondary: 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:from-emerald-400 hover:to-teal-400 focus:ring-emerald-500 shadow-md shadow-emerald-900/30',
    danger: 'bg-gradient-to-r from-red-600 to-rose-600 text-white hover:from-red-500 hover:to-rose-500 focus:ring-red-500 shadow-md shadow-red-900/30',
    outline: 'border-2 border-slate-600 text-slate-100 hover:bg-slate-800/70 focus:ring-sky-500',
    ghost: 'text-sky-300 hover:bg-slate-800/70 focus:ring-sky-500',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-md',
    md: 'px-4 py-2.5 text-base rounded-lg',
    lg: 'px-6 py-3 text-lg rounded-xl',
  };

  const classes = cn(
    baseStyles,
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    isLoading && 'opacity-75 cursor-wait',
    propsClassName
  );

  // If href is provided, render as link-like button
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {isLoading ? '...' : children}
      </a>
    );
  }

  return (
    <button className={classes} disabled={disabled || isLoading} {...props}>
      {isLoading ? '...' : children}
    </button>
  );
};

export default Button;
