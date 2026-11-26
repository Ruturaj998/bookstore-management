import { FiHeart, FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { getImgUrl } from "../../utils/getImgUrl";
import { addToCart, toggleSaved } from "../../redux/features/cart/cartSlice";
import type { store } from "../../redux/store";

export interface Book {
  _id: string;
  coverImage: string;
  title: string;
  description: string;
  category: string;
  newPrice: number;
  oldPrice: number;
}

export default function BookCard({ book, compact = false }: { book: Book; compact?: boolean }) {
  const dispatch = useDispatch();
  const { cartItems, savedBooks } = useSelector((state: ReturnType<typeof store.getState>) => state.cart);
  const saved = savedBooks.includes(String(book._id));
  const inCart = cartItems.some((item) => item._id === book._id);
  const detailUrl = "/books/" + book._id;

  return (
    <article className={"store-card " + (compact ? "" : "sm:grid sm:grid-cols-[100px_1fr]")}>
      <Link to={detailUrl} className="store-cover" aria-label={book.title}>
        <img src={String(getImgUrl(book.coverImage))} alt="" loading="lazy" />
      </Link>
      <div className="flex flex-col gap-2 p-3 sm:p-4">
        <span className="text-xs font-medium capitalize text-slate-600">{book.category}</span>
        <Link to={detailUrl} className="line-clamp-2 font-semibold hover:underline">{book.title}</Link>
        {!compact && <p className="line-clamp-2 text-sm text-slate-600">{book.description}</p>}
        <p className="text-sm font-semibold">${book.newPrice.toFixed(2)} {book.oldPrice > book.newPrice && <del className="ml-1 font-normal text-slate-500">${book.oldPrice.toFixed(2)}</del>}</p>
        <div className="mt-auto flex flex-wrap gap-2">
          {inCart ? <Link className="store-button" to="/cart">View cart</Link> : (
            <button className="store-button" onClick={() => dispatch(addToCart(book))}><FiShoppingCart aria-hidden="true" /> Add to cart</button>
          )}
          <button className="store-icon" onClick={() => dispatch(toggleSaved(book._id))} aria-label={saved ? "Remove " + book.title + " from wishlist" : "Save " + book.title + " to wishlist"} aria-pressed={saved}>
            <FiHeart aria-hidden="true" fill={saved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </article>
  );
}
