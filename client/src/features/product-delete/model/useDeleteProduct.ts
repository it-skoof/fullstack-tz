import { useMutation } from '@tanstack/react-query';
import { productQueries } from '@/entities/product/api/queries';

export function useDeleteProduct() {
  return useMutation(productQueries.delete());
}
