import axios, { AxiosInstance, AxiosError } from 'axios';
import { toast } from 'react-toastify';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add token
    this.api.interceptors.request.use(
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

    // Response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error: AxiosError<any>) => {
        const message = error.response?.data?.message || 'Ocorreu um erro';

        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }

        toast.error(message);
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async register(data: { email: string; password: string; name: string }) {
    const response = await this.api.post('/auth/register', data);
    return response.data;
  }

  async login(data: { email: string; password: string }) {
    const response = await this.api.post('/auth/login', data);
    return response.data;
  }

  async getProfile() {
    const response = await this.api.get('/auth/profile');
    return response.data;
  }

  // Portfolio endpoints
  async createPortfolio(data: any) {
    const response = await this.api.post('/portfolios', data);
    return response.data;
  }

  async getPortfolios() {
    const response = await this.api.get('/portfolios');
    return response.data;
  }

  async getPortfolioById(id: string) {
    const response = await this.api.get(`/portfolios/${id}`);
    return response.data;
  }

  async updatePortfolio(id: string, data: any) {
    const response = await this.api.put(`/portfolios/${id}`, data);
    return response.data;
  }

  async deletePortfolio(id: string) {
    const response = await this.api.delete(`/portfolios/${id}`);
    return response.data;
  }

  async publishPortfolio(id: string) {
    const response = await this.api.post(`/portfolios/${id}/publish`);
    return response.data;
  }

  async unpublishPortfolio(id: string) {
    const response = await this.api.post(`/portfolios/${id}/unpublish`);
    return response.data;
  }

  async updateSections(id: string, sections: any[]) {
    const response = await this.api.put(`/portfolios/${id}/sections`, { sections });
    return response.data;
  }

  // Template endpoints
  async getTemplates(params?: { category?: string; isPremium?: boolean }) {
    const response = await this.api.get('/templates', { params });
    return response.data;
  }

  async getTemplateById(id: string) {
    const response = await this.api.get(`/templates/${id}`);
    return response.data;
  }

  // Public endpoints
  async getPublicPortfolio(slug: string) {
    const response = await this.api.get(`/public/portfolio/${slug}`);
    return response.data;
  }

  // Upload endpoints
  async uploadImage(file: File) {
    const formData = new FormData();
    formData.append('image', file);

    const response = await this.api.post('/upload/image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async uploadMultipleImages(files: File[]) {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('images', file);
    });

    const response = await this.api.post('/upload/images', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }

  async deleteImage(publicId: string) {
    const response = await this.api.delete('/upload/image', {
      data: { publicId },
    });
    return response.data;
  }
}

export default new ApiService();
