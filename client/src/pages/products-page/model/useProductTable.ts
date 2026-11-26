import { useMemo } from 'react';

import { useInfiniteQuery } from '@tanstack/react-query';
import { productQueries } from '@/entities/product/api/queries';

const PAGE_SIZE = 10;

export function useProductTable(category_id: string) {



  const {
    data,
    isLoading: loadingProducts,
    hasNextPage,
    fetchNextPage,
    isFetching,
    isFetchingNextPage,
  } = useInfiniteQuery({
      ...productQueries.list({
      limit: PAGE_SIZE,
      offset: 0,
      category_id:
        category_id !== 'all'
          ? Number(category_id)
          : undefined,
      }),
      initialPageParam: 0,
        getNextPageParam: (lastPage, allPages) => {
        const loadedCount = allPages.reduce(
          (sum, page) => sum + page.items.length,
          0
        );

        return loadedCount < lastPage.total
          ? loadedCount
          : undefined;
      },
  });
  

  const products = useMemo(() => {
    if(data?.pages){
      return data?.pages.flatMap(page => page.items)
    }
    return []
  }, [data])
  
  return {
    products,
    total: data?.pages[0]?.total ?? 0,
    category_id,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    pageSize: PAGE_SIZE,
    isLoading: loadingProducts,
  };
}