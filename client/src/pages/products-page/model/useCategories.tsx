import { categoryQueries } from '@/entities/category';
import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react'

export const useCategories = () => {
  const [category_id, setCategoryId] = useState('all');
  const { data, isLoading: loadingCategories } = useQuery(categoryQueries.categories());
  


  const categories = useMemo(() => {
    if(data?.length){
        return data?.map((el) => ({value: String(el.id), label: el.name}))
    }
    return []
  }, [data])
  return {category_id, setCategoryId, categories, loadingCategories}
}
