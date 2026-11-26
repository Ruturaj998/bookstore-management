import { useState } from "react";
import type { Book } from "../books/BookCard";
import BookCard from "../books/BookCard";

import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination, Navigation } from "swiper/modules";

import { useFetchAllBooksQuery } from "../../redux/features/books/booksApi";

const TopSellers = () => {
  const [selectedCategory, setSelectedCategory] = useState("");

  const { data = [], isLoading, isError } = useFetchAllBooksQuery({});
  const books: Book[] = data;
  const categories = [...new Set(books.map((book) => book.category).filter(Boolean))].sort();

  const filteredBooks = selectedCategory ? books.filter((book) => book.category === selectedCategory) : books;

  return (
    <div className="py-10">
      <h2 className="text-3xl font-semibold mb-6">Top Sellers</h2>
      <div className="mb-8 flex items-center">
        <select
          onChange={(e) => setSelectedCategory(e.target.value)}
          aria-label="Filter top sellers by genre"
          value={selectedCategory}
          name="category"
          id="category"
          className="border bg-[#EAEAEA] border-gray-300 rounded-md px-4 py-2 focus:outline-none"
        >
          <option value="">All genres</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <p role="status">Loading books…</p>}
      {isError && <p role="alert">The catalog could not be loaded.</p>}
      {!isLoading && !isError && !filteredBooks.length && <p>No books in this genre yet.</p>}
      <Swiper
        key={selectedCategory}
        slidesPerView={1}
        spaceBetween={30}
        navigation={true}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 2,
            spaceBetween: 50,
          },
          1180: {
            slidesPerView: 3,
            spaceBetween: 50,
          },
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        {filteredBooks.length > 0 &&
          filteredBooks.map((book) => (
            <SwiperSlide key={book._id}>
              <BookCard book={book} />
            </SwiperSlide>
          ))}
      </Swiper>
    </div>
  );
};

export default TopSellers;
