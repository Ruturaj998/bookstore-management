import { Link } from "react-router";
import bannerImg from "../../assets/banner.png";

export default function Banner() {
  return (
    <section className="grid items-center gap-6 overflow-hidden rounded-3xl bg-emerald-950 px-6 py-10 text-white sm:px-12 md:grid-cols-2">
      <div>
        <h1 className="mb-5 font-serif text-4xl font-medium leading-tight sm:text-6xl">Find your next great read.</h1>
        <p className="mb-6 max-w-md text-emerald-100">Explore fiction, business, and adventure. Save books for later or find something to read today.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link className="store-button" to="/catalog">Explore the catalog</Link>
          <a className="text-sm font-medium underline" href="#newsletter">Get book updates</a>
        </div>
      </div>
      <img src={bannerImg} alt="" className="mx-auto max-h-72 w-full object-contain" />
    </section>
  );
}
