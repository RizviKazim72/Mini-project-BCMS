export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  APPLY_CERTIFICATE: '/apply',
  TRACK_APPLICATION: '/track',
  DOCUMENTS: '/documents',
  PROFILE: '/profile',
  ADMIN: '/admin',
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
  },
  APPLICATION: {
    LIST: '/api/application',
    CREATE: '/api/application/create',
    DETAILS: '/api/application/:id',
    UPDATE: '/api/application/:id',
  },
  CERTIFICATE: {
    LIST: '/api/certificate',
    DETAILS: '/api/certificate/:id',
    DOWNLOAD: '/api/certificate/:id/download',
  },
};
