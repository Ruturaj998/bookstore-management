import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../../context/useAuth";
import { useCreateOrderMutation } from "../../redux/features/orders/ordersApi";
import { clearCart } from "../../redux/features/cart/cartSlice";
import type { store } from "../../redux/store";
import { isPreview } from "../../utils/preview";

const fields = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "street", label: "Street address", autoComplete: "street-address" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State or province", autoComplete: "address-level1" },
  { name: "country", label: "Country", autoComplete: "country-name" },
  { name: "zipcode", label: "Postal code", autoComplete: "postal-code" },
] as const;

type Checkout = Record<(typeof fields)[number]["name"], string> & { accepted: boolean };

export default function CheckoutPage() {
  const { currentUser } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const books = useSelector((state: ReturnType<typeof store.getState>) => state.cart.cartItems);
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<Checkout>();
  const [createOrder] = useCreateOrderMutation();
  const total = books.reduce((sum, book) => sum + book.newPrice, 0).toFixed(2);

  const submit = async ({ name, phone, accepted, ...address }: Checkout) => {
    if (!books.length || !currentUser?.email || !accepted) return;
    try {
      await createOrder({ name, phone, address, email: currentUser.email, productIds: books.map((book) => book._id), totalPrice: total }).unwrap();
      dispatch(clearCart());
      navigate("/orders", { replace: true, state: { placed: true } });
    } catch (error) {
      const data = error && typeof error === "object" && "data" in error ? error.data : null;
      const message = data && typeof data === "object" && "message" in data && typeof data.message === "string"
        ? data.message : "Could not place your order. Your cart is still available.";
      setError("root", { message });
    }
  };

  return (
    <section className="mx-auto max-w-2xl py-8">
      <h1 className="mb-4 text-3xl font-semibold">Checkout</h1>
      {!books.length ? <p>Your cart is empty. <Link className="underline" to="/catalog">Browse books</Link></p> : (
        <form className="store-card space-y-5 p-5 sm:p-8" onSubmit={handleSubmit(submit)}>
          <p className="font-semibold">{books.length} books · ${total} · Cash on delivery</p>
          {isPreview && <p className="text-sm text-slate-600">Demo checkout. Use sample contact details. No order is shipped.</p>}
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map((field) => (
              <label className="grid gap-1 text-sm" key={field.name}>
                {field.label}
                <input className="store-field" required type={"type" in field ? field.type : "text"} autoComplete={isPreview ? "off" : field.autoComplete}
                  {...register(field.name, { required: true, validate: (value) => Boolean(value.trim()) })} />
                {errors[field.name] && <span role="alert">Enter {field.label.toLowerCase()}.</span>}
              </label>
            ))}
          </div>
          <div className="flex items-start gap-2">
            <input id="accept-terms" type="checkbox" required {...register("accepted", { required: true })} />
            <label htmlFor="accept-terms">I agree to the terms.</label>
            <Link to="/terms" target="_blank" rel="noopener noreferrer" className="underline">Read terms</Link>
          </div>
          {errors.root && <p role="alert">{errors.root.message}</p>}
          <button className="store-button" disabled={isSubmitting}>{isSubmitting ? "Placing order…" : "Place order"}</button>
        </form>
      )}
    </section>
  );
}
