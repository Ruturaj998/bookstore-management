import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { readLocal } from "../utils/preview";

export default function Footer() {
  const [message, setMessage] = useState("");
  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = String(new FormData(form).get("email")).trim().toLowerCase();
    try {
      const emails = readLocal<string[]>("bookstore.newsletter", []);
      if (!emails.includes(email)) localStorage.setItem("bookstore.newsletter", JSON.stringify([...emails, email]));
      setMessage("Subscription preference saved on this device.");
      form.reset();
    } catch {
      setMessage("Could not save your preference. Please try again.");
    }
  };

  return (
    <footer className="bg-emerald-950 px-4 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-10">
        <div>
          <Link to="/" className="text-lg font-semibold">Ruturaj’s Bookstore</Link>
          <nav aria-label="Footer navigation" className="mt-4 flex flex-wrap gap-4 text-sm">
            <Link to="/catalog">Browse books</Link>
            <Link to="/about">About</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </nav>
        </div>
        <form id="newsletter" className="w-full max-w-md scroll-mt-6" onSubmit={subscribe}>
          <label htmlFor="newsletter-email" className="mb-3 block font-semibold">Bookstore newsletter</label>
          <div className="flex flex-wrap gap-2">
            <input className="store-field min-w-0 flex-1 text-slate-900" id="newsletter-email" name="email" type="email" required placeholder="Email address" />
            <button className="store-button" type="submit">Subscribe</button>
          </div>
          <p role="status" className="mt-2 text-sm text-emerald-100">{message}</p>
        </form>
      </div>
    </footer>
  );
}
