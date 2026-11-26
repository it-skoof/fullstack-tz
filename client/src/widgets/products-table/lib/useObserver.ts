import { useCallback, useEffect } from 'react'


interface Props{
  observerTarget: React.RefObject<HTMLTableRowElement | null>
  hasNextPage: boolean
  isFetchingNextPage: boolean
  fetchFn: () => void
}
export const useObserver = ({
  observerTarget,
  hasNextPage,
  isFetchingNextPage,
  fetchFn
}: Props) => {
   const observerCallback = useCallback(
      (entries: IntersectionObserverEntry[]) => {
        const [entry] = entries;
  
        if (
          entry.isIntersecting &&
          hasNextPage &&
          !isFetchingNextPage
        ) {
          fetchFn();
        }
      },
      [fetchFn, hasNextPage, isFetchingNextPage],
    );
  
    useEffect(() => {
      const element = observerTarget.current;
  
      if (!element) return;
  
      const observer = new IntersectionObserver(
        observerCallback,
        {
          root: null,
          rootMargin: '0px',
          threshold: 0,
        },
      );
  
      observer.observe(element);
  
      return () => observer.disconnect();
    }, [observerCallback]);
  return null;
}
