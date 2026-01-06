// API service for connecting frontend to backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ApiOptions {
  method?: string;
  body?: any;
  headers?: Record<string, string>;
}

class ApiService {
  private async request(endpoint: string, options: ApiOptions = {}) {
    const { method = 'GET', body, headers = {} } = options;
    
    const config: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    };

    if (body && typeof body === 'object') {
      config.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // Authentication methods
  login = (email: string, password: string) => 
    this.request('/auth/login', { method: 'POST', body: { email, password } });

  validateToken = (token: string) => 
    this.request('/auth/validate', { 
      headers: { 'Authorization': `Bearer ${token}` } 
    });

  getProfile = (token: string) => 
    this.request('/auth/profile', { 
      headers: { 'Authorization': `Bearer ${token}` } 
    });

  // Incident methods
  getIncidents = (token: string) => 
    this.request('/incidents', { 
      headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    });

  getIncident = (id: string, token: string) => 
    this.request(`/incidents/${id}`, { 
      headers: token ? { 'Authorization': `Bearer ${token}` } : {}
    });

  createIncident = (data: any, token: string) => 
    this.request('/incidents', { 
      method: 'POST', 
      body: data,
      headers: { 'Authorization': `Bearer ${token}` } 
    });

  updateIncident = (id: string, data: any, token: string) => 
    this.request(`/incidents/${id}`, { 
      method: 'PUT', 
      body: data,
      headers: { 'Authorization': `Bearer ${token}` } 
    });

  // AI methods
  analyzeContent = (content: string, token: string) => 
    this.request('/ai/analyze-content', { 
      method: 'POST', 
      body: { content },
      headers: { 'Authorization': `Bearer ${token}` } 
    });

  explainIncident = (incidentId: string, userId: string, token: string) => 
    this.request('/ai/explain-incident', { 
      method: 'POST', 
      body: { incidentId, userId },
      headers: { 'Authorization': `Bearer ${token}` } 
    });

  // Report methods
  getExecutiveSummary = (token: string) => 
    this.request('/reports/executive-summary', { 
      headers: { 'Authorization': `Bearer ${token}` } 
    });

  getWeeklyReport = (token: string) => 
    this.request('/reports/weekly', { 
      headers: { 'Authorization': `Bearer ${token}` } 
    });

  getComplianceReport = (type: string, token: string) => 
    this.request(`/reports/compliance?type=${type}`, { 
      headers: { 'Authorization': `Bearer ${token}` } 
    });

  getRiskProfileReport = (userId: string, token: string) => 
    this.request(`/reports/risk-profile/${userId}`, { 
      headers: { 'Authorization': `Bearer ${token}` } 
    });

  getDashboardStats = (token: string) => 
    this.request('/reports/dashboard', { 
      headers: { 'Authorization': `Bearer ${token}` } 
    });
}

export const apiService = new ApiService();