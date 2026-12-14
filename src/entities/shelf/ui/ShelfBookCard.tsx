import { BookOpen } from "lucide-react";
import type { ShelfBook } from "../model/types";
import { useShelfStore } from "../model/useShelfStore";

type ShelfBookCardProps = {
  book: ShelfBook;
};

const ShelfBookCard = ({ book }: ShelfBookCardProps) => {
  const removeBook = useShelfStore((state) => state.removeBook);
  return (
    <article className="group flex h-full flex-col">
      <div className="aspect-2/3 overflow-hidden rounded-xl bg-stone-200 text-stone-400">
        {book.coverId ? (
          <img
            src={`https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`}
            alt={`Обложка «${book.title}»`}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105 hover:cursor-pointer"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center hover:cursor-pointer">
            <BookOpen className="size-8" />
          </div>
        )}
      </div>

      <h2 className="mt-3 line-clamp-2 min-h-12 font-medium text-stone-900">
        {book.title}
      </h2>
      <p className="mt-1 line-clamp-1 text-sm text-stone-600">
        {book.authors?.join(", ") ?? "Автор неизвестен"}
      </p>
      <p className="text-sm text-stone-500">{book.year ?? "Год не указан"}</p>

      <div className="mt-auto pt-3">
        <button
          type="button"
          onClick={() => removeBook(book.key)}
          className="w-full rounded-lg border border-red-600 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-400 hover:text-white cursor-pointer"
        >
          Удалить с полки
        </button>
      </div>
    </article>
  );
};

export default ShelfBookCard;
