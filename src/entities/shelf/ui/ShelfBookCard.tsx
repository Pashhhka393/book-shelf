import { BookOpen } from "lucide-react";
import type { BookStatus, ShelfBook } from "../model/types";
import { useShelfStore } from "../model/useShelfStore";

type ShelfBookCardProps = {
  book: ShelfBook;
};

const ShelfBookCard = ({ book }: ShelfBookCardProps) => {
  const setStatus = useShelfStore((state) => state.setStatus);
  const removeBook = useShelfStore((state) => state.removeBook);

  return (
    <article className="group flex h-full flex-col pb-5">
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

      <div className="mt-auto space-y-2 pt-3">
        <select
          value={book.status}
          onChange={(e) => setStatus(book.key, e.target.value as BookStatus)}
          aria-label="Статус книги"
          className="w-full cursor-pointer rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-700 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
        >
          <option value="want">Хочу прочитать</option>
          <option value="reading">Читаю</option>
          <option value="read">Прочитано</option>
        </select>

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
