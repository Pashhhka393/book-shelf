export type BookStatus = "want" | "reading" | "read";

export type ShelfBook = {
  key: string;
  title: string;
  authors: string[];
  year?: number;
  coverId?: number;
  status: BookStatus;
  rating?: number;
  note?: string;
  addedAt: number;
};
