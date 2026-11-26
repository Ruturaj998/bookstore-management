import DemoInventory from "../pages/dashboard/DemoInventory";
import { isPreview } from "../utils/preview";
import Catalog from "../pages/books/Catalog";
import { BrowserRouter, Link, Outlet, Route, Routes } from "react-router";
import { AdminLogin, Footer, Login, Navbar, Register } from "../components";
import { AuthProvide } from "../context/AuthContext";
import Home from "../pages/home/Home";
import PrivateRoute from "./PrivateRouter";
import AdminRoute from "./AdminRoute";
import { CartPage, CheckoutPage, OrderPage, SingleBook } from "../pages/books";
import {
  AddBook,
  Dashboard,
  DashboardLayout,
  ManageBooks,
  UpdateBook,
  UserDashboard,
} from "../pages/dashboard";

const AppRouter = () => {
  return (
    <>
      <BrowserRouter>
        <AuthProvide>
          <Routes>
            <Route element={<StorefrontLayout />}>
              <Route path="/" element={<Home />} />
              <Route
                path="/orders"
                element={
                  <PrivateRoute>
                    <OrderPage />
                  </PrivateRoute>
                }
              />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/wishlist" element={<Catalog saved />} />
              <Route path="/about" element={<StoreInfo title="About Ruturaj’s Bookstore">Browse the catalog, save your wishlist, and keep track of your orders.</StoreInfo>} />
              <Route path="/privacy" element={<StoreInfo title="Privacy">This browser saves your cart, wishlist, and newsletter preference. Demo orders are stored on this device. Use sample details when trying demo checkout.</StoreInfo>} />
              <Route path="/terms" element={<StoreInfo title="Store terms">Checkout uses cash on delivery. Demo orders are for preview purposes and never ship.</StoreInfo>} />
              <Route path="*" element={<StoreInfo title="Page not found">This page may have moved.</StoreInfo>} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/cart" element={<CartPage />} />
              <Route
                path="/checkout"
                element={
                  <PrivateRoute>
                    <CheckoutPage />
                  </PrivateRoute>
                }
              />
              <Route path="/books/:id" element={<SingleBook />} />
              <Route
                path="/user-dashboard"
                element={
                  <PrivateRoute>
                    <UserDashboard />
                  </PrivateRoute>
                }
              />
            </Route>
            <Route path="/admin" element={<AdminEntry />} />

              <Route
                path="/dashboard"
                element={
                  <AdminRoute>
                    <DashboardLayout />
                  </AdminRoute>
                }
              >
                <Route
                  path=""
                  element={
                    <AdminRoute>
                      <Dashboard />
                    </AdminRoute>
                  }
                />
                <Route
                  path="add-new-book"
                  element={
                    <AdminRoute>
                      <AddBook />
                    </AdminRoute>
                  }
                />
                <Route
                  path="edit-book/:id"
                  element={
                    <AdminRoute>
                      <UpdateBook />
                    </AdminRoute>
                  }
                />
                <Route
                  path="manage-books"
                  element={
                    <AdminRoute>
                      <ManageBooks />
                    </AdminRoute>
                  }
                />
              </Route>
            </Routes>

        </AuthProvide>
      </BrowserRouter>
    </>
  );
};

export default AppRouter;

function StorefrontLayout() {
  return <>
    <Navbar />
    <main className="min-h-screen max-w-screen-2xl mx-auto px-4 py-6 font-primary"><Outlet /></main>
    <Footer />
  </>;
}

function AdminEntry() {
  return <div className="min-h-screen font-primary">
    <header className="border-b border-stone-200 bg-white px-4 py-4">
      <div className="mx-auto flex max-w-4xl flex-wrap justify-between gap-2">
        <span className="font-semibold">Bookstore admin</span>
        <Link to="/" className="text-sm underline">Back to storefront</Link>
      </div>
    </header>
    <main className="px-4">{isPreview ? <DemoInventory /> : <AdminLogin />}</main>
  </div>;
}

function StoreInfo({ title, children }: { title: string; children: string }) {
  return <section className="store-card mx-auto my-10 max-w-xl space-y-4 p-6">
    <h1 className="text-3xl font-semibold">{title}</h1>
    <p className="text-slate-700">{children}</p>
    <Link className="store-button" to="/catalog">Browse books</Link>
  </section>;
}
