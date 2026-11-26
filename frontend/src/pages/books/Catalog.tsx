import { Link, useSearchParams } from "react-router";
import { useSelector } from "react-redux";
import { useFetchAllBooksQuery } from "../../redux/features/books/booksApi";
import type { store } from "../../redux/store";
import BookCard, { type Book } from "./BookCard";

export default function Catalog({ saved = false }: { saved?: boolean }) {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const sort = params.get("sort") ?? "";
  const genre = params.get("genre") ?? "";
  const ids = useSelector((state: ReturnType<typeof store.getState>) => state.cart.savedBooks);
  const { data = [], isLoading, isError, refetch } = useFetchAllBooksQuery({});
  const books: Book[] = data;
  const genres = [...new Set(books.map((book) => book.category).filter(Boolean))].sort();
  const term = query.trim().toLowerCase();
  const matches = books.filter((book) =>
    (!saved || ids.includes(String(book._id))) &&
    (!genre || book.category === genre) &&
    (book.title.toLowerCase().includes(term) || book.description.toLowerCase().includes(term))
  );
  if (sort === "low") matches.sort((a, b) => a.newPrice - b.newPrice);
  if (sort === "high") matches.sort((a, b) => b.newPrice - a.newPrice);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return (
    <section className="mx-auto max-w-6xl py-8">
      <h1 className="mb-6 text-4xl font-semibold">{saved ? "Your wishlist" : "Browse books"}</h1>
      <div className="mb-6 flex flex-wrap gap-3">
        <input className="store-field" type="search" aria-label="Search catalog" placeholder="Title or description" value={query} onChange={(event) => update("q", event.target.value)} />
        <select className="store-field capitalize" aria-label="Genre" value={genre} onChange={(event) => update("genre", event.target.value)}>
          <option value="">All genres</option>
          {genres.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <select className="store-field" aria-label="Sort books" value={sort} onChange={(event) => update("sort", event.target.value)}>
          <option value="">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      {isLoading ? <p role="status">Loading books…</p> : isError ? (
        <p role="alert">Could not load the catalog. <button className="underline" onClick={() => void refetch()}>Try again</button></p>
      ) : (
        <>
          <p role="status" className="mb-5 text-slate-600">{matches.length} {matches.length === 1 ? "book" : "books"}</p>
          {matches.length ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {matches.map((book) => <BookCard key={book._id} book={book} compact />)}
            </div>
          ) : saved ? <Link className="underline" to="/catalog">Browse books to build your wishlist</Link>
            : <button className="underline" onClick={() => setParams({})}>Clear filters</button>}
        </>
      )}
    </section>
  );
}
