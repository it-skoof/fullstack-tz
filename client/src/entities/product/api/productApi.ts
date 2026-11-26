import { apiClient } from '@/shared/api/client';
import type {
  Product,
  ProductPayload,
} from '../model/types';
import type { PagebleResponse } from '@/shared/model';


export const productApi = {
  async getList(params: { limit: number; offset: number; category_id?: number }) {
    return await apiClient.get('/products', { searchParams: params }).json<PagebleResponse<Product>>();
  },
  async create(payload: ProductPayload) {
    return await apiClient.post('/products', { json: payload }).json<Product>();


  },
  async getById(id: number) {
    return await apiClient.get(`/products/${id}`).json<Product>();

  },
  async update(id: number, payload: ProductPayload) {
    return await apiClient.patch(`/products/${id}`, { json: payload }).json<Product>();
 

  },
  async remove(id: number) {
    return await apiClient.delete(`/products/${id}`).then((response) => ({ status: response.status }));
  },
  
};
