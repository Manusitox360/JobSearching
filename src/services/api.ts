import axios from 'axios';

export interface Follow {
  id: number;
  offer_id: number;
  news: string;
  created_at: string;
  updated_at: string;
}

export interface JobOffer {
  id: number;
  info: string;
  company: string;
  logo: string;
  state: 'In progress' | 'Finished';
  created_at: string;
  updated_at: string;
  follows?: Follow[];
}

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

export const offerService = {
  async getAll(): Promise<JobOffer[]> {
    const response = await api.get('/offers');
    return response.data;
  },
  async getById(id: number): Promise<JobOffer> {
    const response = await api.get(`/offers/${id}`);
    return response.data;
  },
  async create(data: Omit<JobOffer, 'id' | 'created_at' | 'updated_at'>): Promise<JobOffer> {
    const response = await api.post('/offers', data);
    return response.data;
  },
  async update(id: number, data: Partial<JobOffer>): Promise<JobOffer> {
    const response = await api.put(`/offers/${id}`, data);
    return response.data;
  },
  async delete(id: number): Promise<void> {
    await api.delete(`/offers/${id}`);
  },
  async addFollow(offerId: number, news: string): Promise<Follow> {
    const response = await api.post(`/offers/${offerId}/follows`, { news });
    return response.data;
  },
};
