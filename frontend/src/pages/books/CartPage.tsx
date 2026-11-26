import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeFromCart } from "../../redux/features/cart/cartSlice";
import type { store } from "../../redux/store";
import { getImgUrl } from "../../utils/getImgUrl";

export default function CartPage() {
  const books = useSelector((state: ReturnType<typeof store.getState>) => state.cart.cartItems);
  const dispatch = useDispatch();
  const total = books.reduce((sum, book) => sum + book.newPrice, 0);

  return (
    <section className="mx-auto max-w-3xl space-y-5 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-semibold">Shopping cart</h1>
        {books.length > 0 && <button className="underline" onClick={() => dispatch(clearCart())}>Clear cart</button>}
      </div>
      {books.length ? (
        <div className="store-card p-4 sm:p-6">
          <ul className="divide-y divide-stone-200">
            {books.map((book) => <li key={book._id} className="flex items-center gap-4 py-4">
              <img alt="" src={String(getImgUrl(book.coverImage))} className="w-12 rounded" />
              <div className="flex-1">
                <Link className="font-medium hover:underline" to={"/books/" + book._id}>{book.title}</Link>
                <p className="text-sm">${book.newPrice.toFixed(2)}</p>
              </div>
              <button className="underline" onClick={() => dispatch(removeFromCart(book))} aria-label={"Remove " + book.title}>Remove</button>
            </li>)}
          </ul>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-semibold">Subtotal · ${total.toFixed(2)}</p>
            <Link className="store-button" to="/checkout">Checkout</Link>
          </div>
        </div>
      ) : <p>Your cart is empty.</p>}
      <Link className="underline" to="/catalog">Continue shopping</Link>
    </section>
  );
}
