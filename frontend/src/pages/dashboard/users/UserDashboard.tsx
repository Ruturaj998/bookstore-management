import { FiArrowRight, FiHeart, FiShoppingBag } from "react-icons/fi";
import { Link } from "react-router";
import { useAuth } from "../../../context/AuthContext";
import { useFetchAllBooksQuery } from "../../../redux/features/books/booksApi";
import { useGetOrderByEmailQuery } from "../../../redux/features/orders/ordersApi";
import type { Book } from "../../books/BookCard";

interface Order {
  _id: string;
  createdAt?: string;
  totalPrice: number | string;
  productIds: Array<string | number>;
}

const currency = new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" });
const dates = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });

export default function UserDashboard() {
  const { currentUser } = useAuth();
  const email = currentUser?.email;
  const { data, isLoading, isError, refetch } = useGetOrderByEmailQuery(email, { skip: !email });
  const { data: books = [] } = useFetchAllBooksQuery({});
  const titles = new Map((books as Book[]).map((book) => [String(book._id), book.title]));
  const recent = [...((data ?? []) as Order[])]
    .sort((a, b) => (Date.parse(b.createdAt ?? "") || 0) - (Date.parse(a.createdAt ?? "") || 0))
    .slice(0, 3);
  const name = currentUser?.displayName?.trim();

  return (
    <section className="mx-auto max-w-4xl space-y-6 py-6 sm:py-10">
      <header className="rounded-2xl bg-emerald-950 p-6 text-white sm:p-9">
        <h1 className="font-serif text-3xl sm:text-4xl">My account</h1>
        {name && <p className="mt-2 text-emerald-100">Welcome back, {name}.</p>}
      </header>
      <nav aria-label="Account shortcuts" className="grid gap-3 sm:grid-cols-2">
        <Link to="/wishlist" className="store-card flex items-center gap-3 p-4 font-medium hover:bg-emerald-50">
          <FiHeart aria-hidden="true" /> Wishlist <FiArrowRight aria-hidden="true" className="ml-auto" />
        </Link>
        <Link to="/cart" className="store-card flex items-center gap-3 p-4 font-medium hover:bg-emerald-50">
          <FiShoppingBag aria-hidden="true" /> Shopping cart <FiArrowRight aria-hidden="true" className="ml-auto" />
        </Link>
      </nav>
      <section className="store-card p-5 sm:p-7" aria-labelledby="recent-orders">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id="recent-orders" className="text-xl font-semibold">Recent orders</h2>
          {recent.length > 0 && <Link to="/orders" className="text-sm font-medium underline">View all orders</Link>}
        </div>
        {isLoading ? <p role="status">Loading orders…</p> : isError ? (
          <p role="alert">Couldn’t load your orders. <button type="button" onClick={() => void refetch()} className="underline">Try again</button></p>
        ) : recent.length ? (
          <ul className="divide-y divide-stone-200">
            {recent.map((order) => {
              const bookNames = order.productIds.map((id) => titles.get(String(id))).filter(Boolean);
              const count = order.productIds.length;
              const date = Date.parse(order.createdAt ?? "");
              return (
                <li key={order._id} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4">
                  <div className="min-w-0">
                    <p className="font-medium">{bookNames.length === count && count > 0 ? bookNames.join(", ") : `${count} ${count === 1 ? "book" : "books"}`}</p>
                    {Number.isFinite(date) && <time className="text-sm text-slate-600" dateTime={order.createdAt}>{dates.format(date)}</time>}
                  </div>
                  <p className="font-semibold">{currency.format(Number(order.totalPrice))}</p>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="space-y-3">
            <p className="text-slate-600">You haven’t placed an order yet.</p>
            <Link className="store-button" to="/catalog">Browse books</Link>
          </div>
        )}
      </section>
    </section>
  );
}
