import { QueryClient } from '@tanstack/react-query';
import ky, { HTTPError } from 'ky';

export const apiClient = ky.create({
  prefix: '/proxy/api',
  hooks: {
    beforeError: [({error}) => {
      const err = error;
      if(err instanceof HTTPError){
        if(err.data?.message){
          err.message = err.data.message
        }
      }
      return error;

    }]
  }
})
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      retry: 0
    }
  }
})