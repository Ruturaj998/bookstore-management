# MERN Bookstore

![Bookstore storefront in dark mode](./images/storefront-dark.jpg)

|           Cart Page            |           Admin Panel           |
| :----------------------------: | :---------------------------------: |
| ![Shopping cart in dark mode](./images/cart-dark.jpg) | ![Demo inventory admin panel in dark mode](./images/admin-dark.jpg) |

<h1 align="center">MERN Bookstore</h1>

<div align="center">

A full-stack bookstore application built with **React**, **Redux Toolkit**, **Express**, and **MongoDB**. Users can browse books, manage their cart, and make purchases, while admins can manage inventory and track analytics.

</div>

## About The Project

**MERN Bookstore** is a modern web application that provides an interactive and user-friendly platform for book enthusiasts. The application consists of a **React frontend** for seamless user experience and an **Express/MongoDB backend** to handle data storage, authentication, and API endpoints.

### Features

- **User Authentication**: Secure login and registration using **JWT** and password hashing with **bcrypt**.
- **Book Management**: View, add, edit, and delete books from the inventory (admin feature).
- **Cart Functionality**: Users can add/remove books from their cart and proceed to checkout.
- **Real-time Analytics**: **Chart.js** integration for displaying sales and inventory statistics.
- **Book covers**: Admin uploads for JPEG, PNG, and WebP images.
- **Responsive UI**: Styled with **Tailwind CSS** and interactive elements via **SweetAlert2**.
- **RESTful API**: Efficient API endpoints with **Express.js**.

## Built With

### Frontend

- **React 19**
- **Redux Toolkit** (state management)
- **React Router** (navigation)
- **Axios** (API requests)
- **Chart.js** (analytics visualization)
- **Tailwind CSS** (modern styling)
- **Firebase** (customer authentication)

### Backend

- **Node.js & Express.js** (server and API handling)
- **MongoDB & Mongoose** (database management)
- **JWT & bcrypt** (authentication security)
- **dotenv** (environment variable management)
- **CORS** (secure API communication)

## What I Learned

Developing **MERN Bookstore** helped me enhance my skills in:

- Structuring a **full-stack MERN application**.
- Implementing **secure authentication** using **JWT & bcrypt**.
- Managing global state efficiently with **Redux Toolkit**.
- Working with **MongoDB & Mongoose** for dynamic data storage.
- Visualizing data using **Chart.js**.
- Handling book cover uploads through the admin dashboard.
- Writing clean and maintainable API endpoints with **Express.js**.

## Useful Resources

1. [React Documentation](https://react.dev/)
2. [Redux Toolkit Docs](https://redux-toolkit.js.org/)
3. [Express.js Guide](https://expressjs.com/)
4. [MongoDB Official Docs](https://www.mongodb.com/docs/)
5. [Chart.js Guide](https://www.chartjs.org/)

## Acknowledgments

This project is a step forward in mastering **Full-stack development**. Thanks to the open-source community for providing valuable libraries and resources that made this project possible.

## Running against real services

- Copy the backend and frontend `.env.example` files to `.env` in their respective directories. Set the MongoDB URL, a strong admin JWT secret, and the same Firebase project ID on both sides.
- Add the deployed storefront origin to `FRONTEND_ORIGINS` and set `VITE_API_URL` in the storefront build if the API runs on a different origin.
- Customer order requests require a verified Firebase email. New orders are assigned to the authenticated Firebase UID. For legacy orders without a UID, verify ownership before assigning their `customerUid` in MongoDB.
- Admin accounts use the `admin` role and a bcrypt password hash. Reset any older plaintext admin passwords before enabling admin access.
- Set `RESEND_API_KEY` to enable live newsletter signups for verified account emails. Create and send broadcasts through Resend separately.
- The local dev demo works without Firebase or MongoDB, with orders and newsletter preferences saved in the current browser.
