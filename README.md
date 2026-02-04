# ShopSwift — React E-commerce App

A React + Redux e-commerce application built with Vite and Material UI. It supports user authentication, product browsing with category filters and pagination, cart management, and checkout.

## Features

- JWT-based login via DummyJSON API
- Product listing with category filter and pagination
- Redux Toolkit store for auth, products, and cart
- Add to cart with live cart count in the navbar
- Checkout view with totals, quantity edits, and order confirmation

## Tech Stack

- React (Vite)
- Redux Toolkit + React Redux
- React Router
- Material UI

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ recommended

### Install & Run

```bash
npm install
npm run dev
```

Open the app at `http://localhost:5173`.

## Login Credentials

Use DummyJSON demo credentials:

- Username: `emilys`
- Password: `emilyspass`

More users: https://dummyjson.com/users

## API References

- Auth: https://dummyjson.com/docs/auth
- Products: https://dummyjson.com/docs/products

## Scripts

- `npm run dev` — start development server
- `npm run build` — build for production
- `npm run preview` — preview the production build

## Project Structure

```
src/
  app/           # Redux store
  components/    # Shared UI components
  features/      # Redux slices (auth, products, cart)
  pages/         # Route-level pages
  routes/        # Route guards
```

## Notes

- Authentication state persists in `localStorage`.
- Cart state resets on page refresh (can be extended to persist).
