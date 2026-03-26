/**
 * Normalizes API error payloads into a user-friendly message.
 */
export const getApiErrorMessage = (error, fallbackMessage = 'Something went wrong') => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.errors?.[0]?.message ||
    fallbackMessage
  );
};
