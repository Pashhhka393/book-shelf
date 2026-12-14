import { useState } from "react";
import { useShelfStore } from "../../../entities/shelf/model/useShelfStore";
import ShelfBookCard from "../../../entities/shelf/ui/ShelfBookCard";

export const ShelfPage = () => {
  const books = useShelfStore((state) => state.books);
  const [filterStatus, setFilterStatus] = useState<
    "all" | "want" | "reading" | "read"
  >("all");

  const visibleBooks =
    filterStatus === "all"
      ? books
      : books.filter((book) => book.status === filterStatus);

  const countWantStatus = books.filter((book) => book.status === "want").length;
  const countReadingStatus = books.filter(
    (book) => book.status === "reading",
  ).length;
  const countReadStatus = books.filter((book) => book.status === "read").length;

  return (
    <section>
      <h1 className="text-2xl font-semibold text-stone-900">Моя полка</h1>

      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Фильтр книг по статусу"
      >
        <button
          type="button"
          aria-pressed={`${filterStatus === "all" ? "true" : "false"}`}
          className={`${filterStatus === "all" ? "border-emerald-600 bg-emerald-50  text-emerald-700" : "border-stone-300 bg-white"} border  inline-flex cursor-pointer items-center gap-1.5 rounded-full  px-3 py-1.5 text-sm font-medium  transition`}
          onClick={() => setFilterStatus("all")}
        >
          Все
          <span className="text-xs font-normal opacity-70">{books.length}</span>
        </button>

        <button
          type="button"
          aria-pressed={`${filterStatus === "want" ? "true" : "false"}`}
          className={`${filterStatus === "want" ? "border-emerald-600 bg-emerald-50  text-emerald-700" : "border-stone-300 bg-white"} border  inline-flex cursor-pointer items-center gap-1.5 rounded-full  px-3 py-1.5 text-sm font-medium  transition`}
          onClick={() => setFilterStatus("want")}
        >
          Хочу
          <span className="text-xs font-normal opacity-70">
            {countWantStatus}
          </span>
        </button>

        <button
          type="button"
          aria-pressed={`${filterStatus === "reading" ? "true" : "false"}`}
          className={`${filterStatus === "reading" ? "border-emerald-600 bg-emerald-50  text-emerald-700" : "border-stone-300 bg-white"} border  inline-flex cursor-pointer items-center gap-1.5 rounded-full  px-3 py-1.5 text-sm font-medium  transition`}
          onClick={() => setFilterStatus("reading")}
        >
          Читаю
          <span className="text-xs font-normal opacity-70">
            {countReadingStatus}
          </span>
        </button>

        <button
          type="button"
          aria-pressed={`${filterStatus === "read" ? "true" : "false"}`}
          className={`${filterStatus === "read" ? "border-emerald-600 bg-emerald-50  text-emerald-700" : "border-stone-300 bg-white"} border  inline-flex cursor-pointer items-center gap-1.5 rounded-full  px-3 py-1.5 text-sm font-medium  transition`}
          onClick={() => setFilterStatus("read")}
        >
          Прочитано
          <span className="text-xs font-normal opacity-70">
            {countReadStatus}
          </span>
        </button>
      </div>

      {books.length === 0 ? (
        <p className="mt-2 text-stone-600">
          Здесь будут книги, которые ты добавил.
        </p>
      ) : (
        <>
          <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {visibleBooks.length === 0 ? (
              <li>В этом статусе пока нет книг</li>
            ) : (
              visibleBooks.map((book) => (
                <li key={book.key} className="h-full">
                  <ShelfBookCard book={book} />
                </li>
              ))
            )}
          </ul>
        </>
      )}
    </section>
  );
};
