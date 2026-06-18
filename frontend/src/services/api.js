import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to inject the JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (name, email, password) => {
    return api.post('/auth/register', { name, email, password });
  },
  login: (email, password) => {
    // OAuth2PasswordRequestForm expects form-data
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);
    return api.post('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
  },
  getCurrentUser: () => {
    return api.get('/users/me');
  }
};

export const websiteTestAPI = {
  runTest: (url) => {
    return api.post('/api/tests/website/', { url });
  },
  getTests: () => {
    return api.get('/api/tests/website/');
  }
};

export const dashboardAPI = {
  getStats: () => {
    return api.get('/api/dashboard/stats');
  }
};

export const chatbotTestAPI = {
  runTest: (url, scenario) => {
    return api.post('/api/tests/chatbot/', { url, scenario });
  },
  getTests: () => {
    return api.get('/api/tests/chatbot/');
  }
};

export const assistantAPI = {
  chat: (message, history) => {
    return api.post('/api/assistant/chat', { message, history });
  }
};

export default api;
