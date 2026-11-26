import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { readLocal } from "../../../utils/preview";
import type { Book } from "../../../pages/books/BookCard";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: readLocal<Book[]>("bookstore.cart", []),
    savedBooks: readLocal<string[]>("bookstore.wishlist", []),
  },
  reducers: {
    addToCart: (state, { payload }: PayloadAction<Book>) => {
      if (!state.cartItems.some((item) => item._id === payload._id)) state.cartItems.push(payload);
    },
    removeFromCart: (state, { payload }: PayloadAction<{ _id: string }>) => {
      state.cartItems = state.cartItems.filter((item) => item._id !== payload._id);
    },
    clearCart: (state) => { state.cartItems = []; },
    toggleSaved: (state, { payload }: PayloadAction<string>) => {
      const id = String(payload);
      const index = state.savedBooks.indexOf(id);
      if (index === -1) state.savedBooks.push(id);
      else state.savedBooks.splice(index, 1);
    },
  },
});

export const { addToCart, removeFromCart, clearCart, toggleSaved } = cartSlice.actions;
export default cartSlice.reducer;
