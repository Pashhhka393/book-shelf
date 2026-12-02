import { BookOpen, Search } from "lucide-react";
import { useState } from "react";
import { useBookSearch } from "../../../features/book-search/model/useBookSearch";

export const SearchPage = () => {
  const [query, setQuery] = useState<string>("");
  const trimmedQuery = query.trim();
  const {
    data,
    isError,
    isPending,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useBookSearch(query);

  const books = data?.pages.flatMap((page) => page.items) ?? [];

  return (
    <section>
      <h1 className="text-2xl font-semibold text-stone-900">Поиск книг</h1>

      <div className="relative mt-6 max-w-xl">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-stone-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Название книги или автор"
          className="w-full rounded-xl border border-stone-300 bg-white py-3 pl-10 pr-4 text-stone-900 outline-none transition focus:border-emerald-600"
        />
      </div>

      {trimmedQuery.length === 0 ? (
        <p className="mt-6 text-stone-500">
          Начните с названия книги или имени автора.
        </p>
      ) : trimmedQuery.length < 2 ? (
        <p className="mt-6 text-stone-500">Введите хотя бы 2 символа.</p>
      ) : isPending ? (
        <p className="mt-6 text-stone-500">Ищем книги…</p>
      ) : isError ? (
        <div className="mt-6">
          <p className="text-stone-600">Не удалось загрузить книги.</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
          >
            Повторить
          </button>
        </div>
      ) : data && books.length === 0 ? (
        <p className="mt-6 text-stone-500">
          Ничего не найдено. Попробуйте другой запрос.
        </p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
          {books.map((book) => (
            <li key={book.key}>
              <article className="group">
                <div className="aspect-2/3 overflow-hidden rounded-xl bg-stone-200 text-stone-400">
                  {book.cover_i ? (
                    <img
                      src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                      alt={`Обложка «${book.title}»`}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <BookOpen className="size-8" />
                    </div>
                  )}
                </div>

                <h2 className="mt-3 line-clamp-2 font-medium text-stone-900">
                  {book.title}
                </h2>
                <p className="mt-1 line-clamp-1 text-sm text-stone-600">
                  {book.author_name?.join(", ") ?? "Автор неизвестен"}
                </p>
                <p className="text-sm text-stone-500">
                  {book.first_publish_year ?? "Год не указан"}
                </p>
              </article>
            </li>
          ))}
        </ul>
      )}

      {hasNextPage && (
        <button
          type="button"
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          className="mt-6 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isFetchingNextPage ? "Загружаем…" : "Показать ещё"}
        </button>
      )}
    </section>
  );
};
