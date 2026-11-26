import { queryOptions } from "@tanstack/react-query";
import { categoryApi } from "./categoryApi";
import { configureKeys } from "@/shared/lib/configureKeys";




type Keys = 'list'
export const categoryKeys = configureKeys<"category", Keys>('category', 'list');
export const categoryQueries = {

  categories: () =>
    queryOptions({
      queryKey: [...categoryKeys.list],
      queryFn: () => categoryApi.getCategories(),
      select: (data) => data.items,
    }),

}