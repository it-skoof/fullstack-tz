import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { productApi } from "./productApi";
import { configureKeys } from "@/shared/lib/configureKeys";
import type { ProductPayload } from "../model/types";
import { queryClient } from "@/shared/api/client";



type Keys = 'list' | 'details' | 'categories'
export const productKeys = configureKeys<"product", Keys>('product', 'list', 'details', 'categories');
export const productQueries = {
  list: (params: {
  limit: number;
  offset: number,
  category_id?: number;
}) =>
  ({
    queryKey: [...productKeys.list, params],
    queryFn: ({ pageParam = 0 }) =>
      productApi.getList({
        ...params,
        offset: pageParam,
      }),
  }),

  detail: (id: number) =>
    queryOptions({
      queryKey: [...productKeys.details, id],
      queryFn: () => productApi.getById(id),
    }),
  
   save: () => mutationOptions({
    mutationFn: ({id, data} : {id: number, data: ProductPayload}) => productApi.update(id, data),
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [...productKeys.list] });
        queryClient.invalidateQueries({ queryKey: ['dashboard', 'info'] });
    }
   }),
   create: () => mutationOptions({
      mutationFn: (payload: ProductPayload) => productApi.create(payload),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: [...productKeys.list] });
        queryClient.invalidateQueries({ queryKey: ['dashboard', 'info'] });
      }
   }),
   delete: () => mutationOptions({
      mutationFn: (id: number) => productApi.remove(id),
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: [...productKeys.list] });
        queryClient.invalidateQueries({ queryKey: ['dashboard', 'info'] });
      }
   })
}