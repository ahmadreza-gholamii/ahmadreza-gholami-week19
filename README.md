# Warehouse Admin

React and Vite inventory management admin panel.

## Setup

1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env`.
3. Set `VITE_API_URL` to the inventory backend base URL.
4. Start development mode:
   `npm run dev`

## Scripts

- `npm run dev` - start the Vite development server
- `npm run build` - create a production build
- `npm run lint` - run ESLint

## Inventory phase features

The stock-status threshold is configurable with `VITE_LOW_STOCK_THRESHOLD`
(default: `10`). It is applied only to the quantity returned by the backend.

Sorting is currently client-side over the products loaded on the active page
because the inspected product API contract does not document sort parameters.
Server-side sorting will require an explicit backend parameter contract.

## Favorites backend contract required

The inspected backend exposes no favorites endpoint or product favorite field.
Favorites are currently persisted only in browser `localStorage` and are
clearly scoped as a temporary local fallback. They are synchronized across
open views in this browser, but not across users, devices, or the backend.

The backend should provide authenticated endpoints such as:

- `GET /favorites` — list favorite product IDs for the authenticated user.
- `POST /favorites/{productId}` — add a product to favorites.
- `DELETE /favorites/{productId}` — remove a product from favorites.

Responses should be JSON and persist the relationship by authenticated user
and product ID. Bearer authentication is required through the existing
`Authorization` header.

## Authentication and session behavior

- Authentication state is restored after refresh and JWT `exp` values are
  checked when a JWT-shaped token is received.
- Opaque bearer tokens remain valid until a backend request receives `401`.
- A rejected token clears the frontend token, React Query cache, and local
  favorites fallback, then redirects to `/login`.
- Protected routes wait until auth initialization completes.
- Bearer tokens are stored in `localStorage` because that is compatible with
  the existing frontend authentication mechanism. This protects against
  accidental server-header mistakes but does not eliminate XSS risk.
- Vite variables prefixed with `VITE_` are public browser configuration; API
  secrets must never be placed in them.

## Dashboard analytics

Dashboard metrics are calculated from real `GET /products` responses.
The dashboard requests page 1 with `limit=10`, then retrieves the remaining
documented pages when `totalPages` indicates them.

- Inventory quantity: sum of product quantities.
- Inventory value: sum of `price * quantity`.
- Low stock: quantity greater than zero and below
  `VITE_LOW_STOCK_THRESHOLD` (default `10`).
- Out of stock: quantity equal to zero.

If a page fails, the dashboard explicitly marks inventory calculations as
partial and does not present them as complete global totals.