import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  register: async (email, password, name, role) => {
    const response = await api.post('/auth/register', { email, password, name, role });
    return response.data;
  },
};

// Alerts endpoints
export const alertService = {
  getAlerts: async () => {
    const response = await api.get('/alerts');
    return response.data;
  },
  createAlert: async (type, lat, lng, severity) => {
    const response = await api.post('/alerts', { type, lat, lng, severity });
    return response.data;
  },
  verifyAlert: async (id, status) => {
    const response = await api.patch(`/alerts/${id}/verify`, { status });
    return response.data;
  },
};

// Donations endpoints
export const donationService = {
  createCheckoutSession: async (amount) => {
    const response = await api.post('/donations/checkout', { amount });
    return response.data;
  },
  getHistory: async () => {
    const response = await api.get('/donations/history');
    return response.data;
  },
};

// Organizations endpoints
export const orgService = {
  onboard: async (name) => {
    const response = await api.post('/organizations/onboard', { name });
    return response.data;
  },
  submitReport: async (month, year, content) => {
    const response = await api.post('/organizations/reports', { month, year, content });
    return response.data;
  },
  getStatus: async () => {
    const response = await api.get('/organizations/status');
    return response.data;
  },
};

// Rankings / Leaderboards endpoints
export const rankingService = {
  getTopDonors: async () => {
    const response = await api.get('/rankings/donors');
    return response.data;
  },
  getTopOrgs: async () => {
    const response = await api.get('/rankings/organizations');
    return response.data;
  },
};

export default api;
