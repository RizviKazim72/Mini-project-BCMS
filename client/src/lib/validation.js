/**
 * Form validation utilities
 * Validates email, password, and other form fields
 */

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email) return 'Email is required';
  if (!regex.test(email)) return 'Please enter a valid email';
  return '';
};

export const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return '';
};

export const validateName = (name) => {
  if (!name) return 'Name is required';
  if (name.length < 3) return 'Name must be at least 3 characters';
  return '';
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return 'Please confirm password';
  if (password !== confirmPassword) return 'Passwords do not match';
  return '';
};

/**
 * Register form validation - matches backend validator exactly
 * Backend expects: name (min 3), email, password (min 6), role
 * NO confirmPassword field
 */
export const validateRegisterForm = (formData) => {
  const errors = {};

  errors.name = validateName(formData.name);
  errors.email = validateEmail(formData.email);
  errors.password = validatePassword(formData.password);

  // Remove empty errors
  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v));
};

/**
 * Login form validation
 */
export const validateLoginForm = (formData) => {
  const errors = {};

  errors.email = validateEmail(formData.email);
  errors.password = validatePassword(formData.password);

  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v));
};
