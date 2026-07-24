import api from './api';

export interface HealthResponse {
  status: string;
  service: string;
}

export interface ReadinessResponse {
  status: string;
  checks: {
    database: string;
    redis: string;
  };
}

export const healthService = {
  async getHealth(): Promise<HealthResponse> {
    const response = await api.get<HealthResponse>('/health');
    return response.data;
  },

  async getReadiness(): Promise<ReadinessResponse> {
    const response = await api.get<ReadinessResponse>('/health/ready');
    return response.data;
  },
};
