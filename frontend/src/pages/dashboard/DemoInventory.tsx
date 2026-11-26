import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAddBookMutation, useDeleteBookMutation, useFetchAllBooksQuery, useUpdateBookMutation } from "../../redux/features/books/booksApi";
import type { Book } from "../books/BookCard";

type Fields = Omit<Book, "_id">;
const empty: Fields = { title: "", description: "", category: "", newPrice: 0, oldPrice: 0, coverImage: "book-1.png" };

export default function DemoInventory() {
  const [editing, setEditing] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const { data = [], isLoading } = useFetchAllBooksQuery({});
  const books: Book[] = data;
  const { register, reset, handleSubmit, formState: { isSubmitting } } = useForm<Fields>({ defaultValues: empty });
  const [add] = useAddBookMutation();
  const [update] = useUpdateBookMutation();
  const [remove, { isLoading: deleting }] = useDeleteBookMutation();

  const save = async (values: Fields) => {
    try {
      if (editing !== null) await update({ ...values, id: editing }).unwrap();
      else await add(values).unwrap();
      setMessage(editing === null ? "Book added." : "Book updated.");
      reset(empty);
      setEditing(null);
    } catch {
      setMessage("Could not save this book.");
    }
  };

  return (
    <section className="mx-auto max-w-4xl space-y-5 py-8">
      <h1 className="text-3xl font-semibold">Demo inventory</h1>
      <p className="text-slate-600">Changes affect the sample catalog on this device.</p>
      <form className="store-card grid gap-3 p-5 sm:grid-cols-2" onSubmit={handleSubmit(save)}>
        <label className="grid gap-1">Title<input className="store-field" required {...register("title")} /></label>
        <label className="grid gap-1">Genre<input className="store-field" required {...register("category")} /></label>
        <label className="grid gap-1 sm:col-span-2">Description<textarea className="store-field" required {...register("description")} /></label>
        <label className="grid gap-1">Price<input className="store-field" required type="number" step="0.01" min="0" {...register("newPrice", { valueAsNumber: true })} /></label>
        <label className="grid gap-1">Original price<input className="store-field" type="number" step="0.01" min="0" {...register("oldPrice", { setValueAs: (value) => Number(value) })} /></label>
        <label className="grid gap-1">Sample cover<select className="store-field" {...register("coverImage")}>
          {Array.from({ length: 20 }, (_, index) => <option key={index} value={"book-" + (index + 1) + ".png"}>Cover {index + 1}</option>)}
        </select></label>
        <div className="flex items-end gap-2">
          <button className="store-button" disabled={isSubmitting}>{editing === null ? "Add book" : "Save changes"}</button>
          {editing !== null && <button className="store-icon" type="button" onClick={() => { setEditing(null); reset(empty); }}>Cancel</button>}
        </div>
      </form>
      <p role="status">{message}</p>
      {isLoading ? <p>Loading inventory…</p> : <ul className="store-card divide-y divide-stone-200 px-4">
        {books.map((book) => <li key={book._id} className="flex flex-wrap items-center gap-2 py-3">
          <span className="flex-1">{book.title}</span>
          <button className="store-icon" aria-label={"Edit " + book.title} onClick={() => { setEditing(String(book._id)); reset(book); }}>Edit</button>
          <button className="store-icon" disabled={deleting} aria-label={"Delete " + book.title} onClick={async () => {
            try {
              await remove(book._id).unwrap();
              if (editing === String(book._id)) { reset(empty); setEditing(null); }
              setMessage("Book removed.");
            } catch { setMessage("Could not remove this book."); }
          }}>Delete</button>
        </li>)}
      </ul>}
    </section>
  );
}
