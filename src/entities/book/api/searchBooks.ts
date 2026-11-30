import { bookSearchResponseSchema, type BookSearchItem } from "../model/schema";

const BASE_URL = "https://openlibrary.org";

export type SearchBooksResult = {
  items: BookSearchItem[];
  total: number;
};

export const searchBooks = async (
  query: string,
  page = 1,
): Promise<SearchBooksResult> => {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    limit: "20",
    fields: "key,title,author_name,first_publish_year,cover_i",
  });

  const response = await fetch(`${BASE_URL}/search.json?${params}`);

  if (!response.ok) {
    throw new Error(`Open Library request failed: ${response.status}`);
  }

  const data = bookSearchResponseSchema.parse(await response.json());

  return {
    items: data.docs,
    total: data.numFound,
  };
};
