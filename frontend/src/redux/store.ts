import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './features/cart/cartSlice'
import booksApi from './features/books/booksApi'
import ordersApi from './features/orders/ordersApi'

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [booksApi.reducerPath]: booksApi.reducer,
    [ordersApi.reducerPath]: ordersApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(booksApi.middleware, ordersApi.middleware),
})

let previousCart = store.getState().cart;
store.subscribe(() => {
  const cart = store.getState().cart;
  if (cart === previousCart) return;
  previousCart = cart;
  try {
    localStorage.setItem('bookstore.cart', JSON.stringify(cart.cartItems));
    localStorage.setItem('bookstore.wishlist', JSON.stringify(cart.savedBooks));
  } catch {
    // The current session remains usable when browser storage is unavailable.
  }
})