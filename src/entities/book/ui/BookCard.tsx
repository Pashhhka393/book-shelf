import { BookOpen } from "lucide-react";
import type { BookSearchItem } from "../model/schema";
import { useShelfStore } from "../../shelf/model/useShelfStore";

type BookCardProps = {
  book: BookSearchItem;
};

const BookCard = ({ book }: BookCardProps) => {
  const addBook = useShelfStore((state) => state.addBook);
  const isOnShelf = useShelfStore((state) =>
    state.books.some((item) => item.key === book.key),
  );

  return (
    <article className="group flex h-full flex-col">
      <div className="aspect-2/3 overflow-hidden rounded-xl bg-stone-200 text-stone-400">
        {book.cover_i ? (
          <img
            src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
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
        {book.author_name?.join(", ") ?? "Автор неизвестен"}
      </p>
      <p className="text-sm text-stone-500">
        {book.first_publish_year ?? "Год не указан"}
      </p>

      <div className="mt-auto pt-3">
        <button
          type="button"
          onClick={() => addBook(book)}
          disabled={isOnShelf}
          className="w-full rounded-lg border border-emerald-600 px-3 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-50 disabled:cursor-default disabled:border-stone-300 disabled:text-stone-400 disabled:hover:bg-transparent cursor-pointer"
        >
          {isOnShelf ? "На полке" : "На полку"}
        </button>
      </div>
    </article>
  );
};

export default BookCard;
