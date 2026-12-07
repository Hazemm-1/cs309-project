# UniTrade — Integrated Frontend and Backend

This package combines the supplied Express/MongoDB Backend with the updated React/Vite Frontend. The Backend source files were kept as supplied; the Frontend was updated to use the existing API routes.

## Prerequisites

- Node.js 22.22.0 or newer (the supplied `react-router` dependency declares this engine requirement)
- npm
- A running MongoDB instance

## Backend setup

1. Open a terminal in `Backend`.
2. Run `npm install`.
3. Copy `src/config/.env.example` to `src/config/.env.dev`.
4. Set the database and application secrets to your own local values.
5. Set `SEED_MODERATOR_EMAIL` to an allowed university email and `SEED_MODERATOR_PASSWORD` to a password of at least 8 characters. Optional `SEED_MODERATOR_FIRST_NAME`, `SEED_MODERATOR_LAST_NAME`, and `SEED_MODERATOR_UNIVERSITY` values customize the seeded moderator profile.
6. Run `npm run seed` once to create the moderator and starter categories, then run `npm run watch`.

The seed command is safe to rerun: it keeps existing categories and does not reset an existing moderator's password. If the configured email already belongs to a student account, the command stops rather than changing that account's role.

The API default base URL is `http://localhost:5000/api/v1`.

## Frontend setup

1. Open a second terminal in `Frontend`.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `VITE_API_BASE_URL=http://localhost:5000/api/v1` if the Backend is running elsewhere.
5. Run `npm run dev`.

## Important current Backend constraints

- Listing images can be uploaded with `POST /api/v1/listings/images`. The endpoint requires a Bearer access token for a student account and `multipart/form-data` files under the `images` field. It accepts up to 5 files, each up to 5 MiB, with matching JPG/JPEG, PNG, or WEBP file extensions and MIME types. See the integration guide for the response format.
- Category creation is restricted to the `moderator` role; newly registered users default to `student`. Run the seed command above to bootstrap a moderator and starter categories in a fresh database.
- Cart entries are unique per user and listing. Quantity editing, checkout, and payment are not implemented.
- Favorites, orders, and seller messaging/contact APIs are not included in the supplied Backend and are not represented as working features in this integration.
- The Backend's listing and review routes require a Bearer access token. Category read routes are public.
- The Frontend requests the current user's active listings with `GET /api/v1/listings?mine=true`. The Backend scopes that query to the authenticated user; there is no separate “my listings” endpoint.

Do not commit `.env.dev` or share real credentials. The uploaded Backend archive included an environment file; this combined package intentionally omits it. If it contained real secrets, rotate them before deploying or sharing the project further.
