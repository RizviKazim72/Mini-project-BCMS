/**
 * Utility function to merge classNames conditionally
 * Similar to clsx/classnames but minimal implementation
 */
export const cn = (...classes) => {
  return classes
    .filter(Boolean)
    .join(' ')
    .trim();
};

/**
 * Get responsive class based on screen size
 */
export const getResponsiveClass = (mobile, tablet, desktop) => {
  return `${mobile} sm:${tablet} lg:${desktop}`;
};
