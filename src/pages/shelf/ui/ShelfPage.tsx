import { useShelfStore } from "../../../entities/shelf/model/useShelfStore";
import ShelfBookCard from "../../../entities/shelf/ui/ShelfBookCard";

export const ShelfPage = () => {
  const books = useShelfStore((state) => state.books);

  return (
    <section>
      <h1 className="text-2xl font-semibold text-stone-900">Моя полка</h1>
      {books.length === 0 ? (
        <p className="mt-2 text-stone-600">
          Здесь будут книги, которые ты добавил.
        </p>
      ) : (
        <>
          <ul className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {books.map((book) => (
              <li key={book.key} className="h-full">
                <ShelfBookCard book={book} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
};
