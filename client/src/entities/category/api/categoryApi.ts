import { apiClient } from '@/shared/api/client';
import type {
  Category,
} from '../model/types';
import type { PagebleResponse } from '@/shared/model';


export const categoryApi = {


  async getCategories() {
    return await apiClient.get('/categories').json<PagebleResponse<Category>>();

  },

  
};
