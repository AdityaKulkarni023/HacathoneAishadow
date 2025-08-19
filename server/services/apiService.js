const axios = require('axios');

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://your-production-api.com/api' 
  : 'http://localhost:5000/api';

class ApiService {
  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized access
          localStorage.removeItem('authToken');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth methods
  async login(email, password) {
    const response = await this.client.post('/auth/login', { email, password });
    return response.data;
  }

  async verifyToken() {
    const response = await this.client.get('/auth/verify');
    return response.data;
  }

  // Data methods
  async getAllData() {
    const response = await this.client.get('/data/all');
    return response.data;
  }

  async getTasks() {
    const response = await this.client.get('/data/tasks');
    return response.data;
  }

  async getEmails() {
    const response = await this.client.get('/data/emails');
    return response.data;
  }

  async getMeetings() {
    const response = await this.client.get('/data/meetings');
    return response.data;
  }

  async getMessages() {
    const response = await this.client.get('/data/messages');
    return response.data;
  }

  // AI methods
  async generateDailyPlan(tasks, meetings, emails) {
    const response = await this.client.post('/ai/daily-plan', {
      tasks,
      meetings,
      emails
    });
    return response.data;
  }

  async generateMeetingPrep(meeting, relatedTasks, relatedEmails) {
    const response = await this.client.post('/ai/meeting-prep', {
      meeting,
      relatedTasks,
      relatedEmails
    });
    return response.data;
  }

  async generateReplySuggestion(message, context = {}) {
    const response = await this.client.post('/ai/reply-suggestion', {
      message,
      context
    });
    return response.data;
  }

  async getProductivityInsights(tasks, meetings, emails) {
    const response = await this.client.post('/ai/productivity-insights', {
      tasks,
      meetings,
      emails
    });
    return response.data;
  }
}

module.exports = new ApiService();