import { useQuery } from "@tanstack/react-query";
import { searchBooks } from "../../../entities/book/api/searchBooks";
import { useDebouncedValue } from "./useDebouncedValue";

export const useBookSearch = (query: string, page: number = 1) => {
  const normalizedQuery = query.trim();
  const debouncedQuery = useDebouncedValue(normalizedQuery, 400);

  return useQuery({
    queryKey: ["book-search", debouncedQuery, page],
    queryFn: () => searchBooks(debouncedQuery, page),
    enabled: debouncedQuery.length >= 2,
  });
};
