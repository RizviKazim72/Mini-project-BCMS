import { http } from './http';
import { getApiErrorMessage } from './apiError';

/**
 * Auth API calls
 * Handles registration, login, and token management
 * Matches backend endpoints exactly
 */
export const authAPI = {
  register: async (data) => {
    try {
      const response = await http.post('/api/auth/register', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Registration failed'),
      };
    }
  },

  login: async (email, password) => {
    try {
      const response = await http.post('/api/auth/login', {
        email,
        password,
      });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Login failed'),
      };
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await http.get('/api/auth/me');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to fetch user'),
      };
    }
  },

  logout: async () => {
    try {
      await http.post('/api/auth/logout', {});
      localStorage.removeItem('token');
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Logout failed'),
      };
    }
  },

  updateIndustry: async (industryType) => {
    try {
      const response = await http.put('/api/auth/update-industry', { industryType });
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to update industry'),
      };
    }
  },
};

/**
 * Token management
 */
export const tokenManager = {
  setToken: (token) => localStorage.setItem('token', token),

  getToken: () => localStorage.getItem('token'),

  removeToken: () => localStorage.removeItem('token'),

  isAuthenticated: () => !!localStorage.getItem('token'),
};
