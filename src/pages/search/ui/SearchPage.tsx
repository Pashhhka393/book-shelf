import { Search } from "lucide-react";
import { useState } from "react";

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

      <p className="mt-6 text-stone-500">
        {query.trim()
          ? "Здесь появятся результаты поиска."
          : "Начните с названия книги или имени автора."}
      </p>
    </section>
  );
};
