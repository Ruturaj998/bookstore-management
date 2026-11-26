import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { FiBookOpen, FiHeart, FiSearch, FiShoppingBag, FiUser } from "react-icons/fi";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";
import type { store } from "../redux/store";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const { cartItems, savedBooks } = useSelector((state: ReturnType<typeof store.getState>) => state.cart);
  const navigate = useNavigate();

  const search = (event: FormEvent) => {
    event.preventDefault();
    const text = query.trim();
    navigate(text ? "/catalog?" + new URLSearchParams({ q: text }) : "/catalog");
  };

  return (
    <header className="border-b border-stone-200 bg-white">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-4 sm:gap-6">
        <Link to="/" className="flex items-center gap-2 font-semibold text-emerald-950"><FiBookOpen aria-hidden="true" /> Ruturaj’s Bookstore</Link>
        <Link to="/catalog" className="text-sm font-medium hover:underline">Browse</Link>
        <form role="search" onSubmit={search} className="order-last flex min-w-0 flex-grow gap-1 sm:order-none">
          <input className="store-field min-w-0 flex-1" type="search" aria-label="Search books" placeholder="Search books" value={query} onChange={(event) => setQuery(event.target.value)} />
          <button type="submit" className="store-icon" aria-label="Submit search"><FiSearch /></button>
        </form>
        <div className="relative ml-auto flex items-center gap-2">
          <Link to="/wishlist" className="store-icon" aria-label={"Wishlist, " + savedBooks.length + " books"}><FiHeart aria-hidden="true" />{savedBooks.length}</Link>
          <Link to="/cart" className="store-icon" aria-label={"Cart, " + cartItems.length + " books"}><FiShoppingBag aria-hidden="true" />{cartItems.length}</Link>
          {currentUser ? (
            <>
              <button className="store-icon" aria-label="Account" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><FiUser /></button>
              {menuOpen && <div className="store-card absolute right-0 top-full z-30 mt-2 grid w-44 gap-3 p-4">
                <Link to="/user-dashboard" onClick={() => setMenuOpen(false)}>My account</Link>
                <Link to="/orders" onClick={() => setMenuOpen(false)}>Orders</Link>
                <button className="text-left hover:underline" onClick={async () => {
                  await logout();
                  setMenuOpen(false);
                  navigate("/");
                }}>Sign out</button>
              </div>}
            </>
          ) : <Link to="/login" className="store-icon" aria-label="Sign in"><FiUser /></Link>}
        </div>
      </nav>
    </header>
  );
}
