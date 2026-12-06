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
4. Set `CONNECTION_URL`, `ACCESS_TOKEN_SECRET`, `REFRESH_TOKEN_SECRET`, and `ENCRYPTION_KEY` to your own local values.
5. Run `npm run watch`.

The API default base URL is `http://localhost:5000/api/v1`.

## Frontend setup

1. Open a second terminal in `Frontend`.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `VITE_API_BASE_URL=http://localhost:5000/api/v1` if the Backend is running elsewhere.
5. Run `npm run dev`.

## Important current Backend constraints

- The Backend does not expose a file-upload endpoint. Listing images must be 1–5 HTTP/HTTPS URLs.
- Active categories must exist in MongoDB before students can create listings. Category creation is restricted to the `moderator` role; newly registered users default to `student`.
- Cart entries are unique per user and listing. Quantity editing, checkout, and payment are not implemented.
- Favorites, orders, and seller messaging/contact APIs are not included in the supplied Backend and are not represented as working features in this integration.
- The Backend's listing and review routes require a Bearer access token. Category read routes are public.
- The Frontend gets the current user's active listings by filtering the protected `GET /listings` response because there is no dedicated endpoint for a user's listings.

Do not commit `.env.dev` or share real credentials. The uploaded Backend archive included an environment file; this combined package intentionally omits it. If it contained real secrets, rotate them before deploying or sharing the project further.
