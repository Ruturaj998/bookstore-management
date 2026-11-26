import { useParams, Link } from "react-router";
import { useFetchBookByIdQuery } from "../../redux/features/books/booksApi";
import BookCard from "./BookCard";

export default function SingleBook() {
  const { id } = useParams();
  const { data: book, isLoading, isError } = useFetchBookByIdQuery(id, { skip: !id });
  return (
    <section className="mx-auto max-w-xl space-y-5 py-8">
      <Link to="/catalog" className="underline">Back to catalog</Link>
      {isLoading ? <p role="status">Loading book…</p> : isError || !book ? (
        <h1 className="text-2xl font-semibold">Book unavailable</h1>
      ) : (
        <>
          <h1 className="text-3xl font-semibold">{book.title}</h1>
          <BookCard book={book} compact />
          <p className="text-slate-700">{book.description}</p>
        </>
      )}
    </section>
  );
}
