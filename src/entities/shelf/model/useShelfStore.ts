import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BookSearchItem } from "../../book/model/schema";
import type { BookStatus, ShelfBook } from "./types";

type ShelfState = {
  books: ShelfBook[];
  addBook: (book: BookSearchItem) => void;
  removeBook: (key: string) => void;
  setStatus: (key: string, status: BookStatus) => void;
};

export const useShelfStore = create<ShelfState>()(
  persist(
    (set) => ({
      books: [],
      addBook: (book) =>
        set((state) =>
          state.books.some((item) => item.key === book.key)
            ? state
            : {
                books: [
                  ...state.books,
                  {
                    key: book.key,
                    title: book.title,
                    authors: book.author_name ?? [],
                    year: book.first_publish_year,
                    coverId: book.cover_i,
                    status: "want",
                    addedAt: Date.now(),
                  },
                ],
              },
        ),

      removeBook: (key) =>
        set((state) => ({
          books: state.books.filter((book) => book.key !== key),
        })),

      setStatus: (key, status) =>
        set((state) => ({
          books: state.books.map((book) =>
            book.key === key ? { ...book, status } : book,
          ),
        })),
    }),
    {
      name: "book-shelf",
      partialize: (state) => ({ books: state.books }),
    },
  ),
);
