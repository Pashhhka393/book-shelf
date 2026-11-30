import { useQuery } from "@tanstack/react-query";
import { searchBooks } from "../../../entities/book/api/searchBooks";

export const useBookSearch = (query: string, page: number = 1) => {
  const normalizedQuery = query.trim();

  return useQuery({
    queryKey: ["book-search", normalizedQuery, page],
    queryFn: () => searchBooks(normalizedQuery, page),
    enabled: normalizedQuery.length > 0,
  });
};
