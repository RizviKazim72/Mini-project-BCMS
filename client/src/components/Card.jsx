import { motion } from 'framer-motion';

/**
 * Card - Reusable card component with consistent styling
 */
const Card = ({ children, className = '', clickable = true }) => {
  const baseStyles = 'bg-slate-900/70 backdrop-blur-md rounded-xl border border-slate-700/50 p-6 sm:p-8';
  const hoverStyles = clickable && 'cursor-pointer hover:shadow-xl hover:shadow-sky-900/30 hover:border-sky-400/40 transition-all duration-300';

  return (
    <motion.div
      whileHover={clickable ? { y: -6, scale: 1.01 } : undefined}
      whileTap={clickable ? { scale: 0.99 } : undefined}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={`${baseStyles} ${hoverStyles} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default Card;
