import { useInfiniteQuery } from "@tanstack/react-query";
import { searchBooks } from "../../../entities/book/api/searchBooks";
import { useDebouncedValue } from "./useDebouncedValue";

export const useBookSearch = (query: string) => {
  const normalizedQuery = query.trim();
  const debouncedQuery = useDebouncedValue(normalizedQuery, 400);

  return useInfiniteQuery({
    queryKey: ["book-search", debouncedQuery],
    queryFn: ({ pageParam }) => searchBooks(debouncedQuery, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      const loaded = allPages.reduce((sum, page) => sum + page.items.length, 0);

      return loaded < lastPage.total ? allPages.length + 1 : undefined;
    },
    enabled: debouncedQuery.length >= 2,
  });
};
