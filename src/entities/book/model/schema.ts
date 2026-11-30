import { z } from "zod";

export const bookSearchItemSchema = z.object({
  key: z.string(),
  title: z.string(),
  author_name: z.array(z.string()).optional(),
  first_publish_year: z.number().optional(),
  cover_i: z.number().optional(),
});

export const bookSearchResponseSchema = z.object({
  numFound: z.number(),
  docs: z.array(bookSearchItemSchema),
});

export type BookSearchItem = z.infer<typeof bookSearchItemSchema>;
export type BookSearchResponse = z.infer<typeof bookSearchResponseSchema>;
