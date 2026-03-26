import { http } from './http';
import { getApiErrorMessage } from './apiError';

/**
 * Application API Calls
 */
export const applicationAPI = {
  // Create new application
  create: async (data) => {
    try {
      const response = await http.post('/api/application/create', data);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to create application'),
      };
    }
  },

  // Get user's applications
  getMyApplications: async () => {
    try {
      const response = await http.get('/api/application/my-application');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to fetch applications'),
      };
    }
  },

  // Get all applications (Admin only)
  getAllApplications: async () => {
    try {
      const response = await http.get('/api/application/all');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to fetch applications'),
      };
    }
  },

  // Get application by ID (Admin only)
  getApplicationById: async (id) => {
    try {
      const response = await http.get(`/api/application/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to fetch application'),
      };
    }
  },

  // Update application status (Admin only)
  updateStatus: async (id, status) => {
    try {
      const response = await http.patch(
        `/api/application/${id}/status`,
        { status }
      );
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to update application'),
      };
    }
  },
};

/**
 * Certificate API Calls
 */
export const certificateAPI = {
  // Create certificate from approved application (Admin only)
  create: async (applicationId) => {
    try {
      const response = await http.post(
        `/api/certificate/create/${applicationId}`
      );
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to create certificate'),
      };
    }
  },

  // Get user's certificates
  getMyCertificates: async () => {
    try {
      const response = await http.get('/api/certificate/my');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to fetch certificates'),
      };
    }
  },

  // Get all certificates (Admin only)
  getAllCertificates: async () => {
    try {
      const response = await http.get('/api/certificate/all');
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to fetch certificates'),
      };
    }
  },

  // Get certificate by ID (Admin only)
  getCertificateById: async (id) => {
    try {
      const response = await http.get(`/api/certificate/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to fetch certificate'),
      };
    }
  },

  // Update certificate status (Admin only)
  updateStatus: async (id, status) => {
    try {
      const response = await http.patch(
        `/api/certificate/${id}/status`,
        { status }
      );
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Failed to update certificate'),
      };
    }
  },

  // Verify certificate by number (Public)
  verify: async (certificateNumber) => {
    try {
      const response = await http.get(
        `/api/certificate/verify/${certificateNumber}`
      );
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: getApiErrorMessage(error, 'Certificate not found'),
      };
    }
  },
};
