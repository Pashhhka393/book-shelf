import { BookOpen, Search } from "lucide-react";
import { useState } from "react";

const mockBooks = [
  { id: "1", title: "Чистый код", authors: ["Роберт Мартин"], year: 2008 },
  {
    id: "2",
    title: "JavaScript. Подробное руководство",
    authors: ["Дэвид Флэнаган"],
    year: 2020,
  },
  {
    id: "3",
    title: "Programming TypeScript",
    authors: ["Борис Черный"],
    year: 2019,
  },
  {
    id: "4",
    title: "React в действии",
    authors: ["Марк Тиленс Томас"],
    year: 2019,
  },
];

export const SearchPage = () => {
  const [query, setQuery] = useState<string>("");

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

      {query.trim() ? (
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {mockBooks.map((book) => (
            <li key={book.id}>
              <article>
                <div className="flex aspect-[2/3] items-center justify-center rounded-xl bg-stone-200 text-stone-400">
                  <BookOpen className="size-8" />
                </div>
                <h2 className="mt-3 line-clamp-2 font-medium text-stone-900">
                  {book.title}
                </h2>
                <p className="mt-1 line-clamp-1 text-sm text-stone-600">
                  {book.authors.join(", ")}
                </p>
                <p className="text-sm text-stone-500">{book.year}</p>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 text-stone-500">
          Начните с названия книги или имени автора.
        </p>
      )}
    </section>
  );
};
