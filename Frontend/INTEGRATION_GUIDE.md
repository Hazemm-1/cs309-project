# UniTrade Frontend–Backend Integration

The React/Vite frontend is configured to use the existing Express API. The Backend source has not been modified.

## 1. Run the Backend

From the Backend project directory:

```bash
npm install
npm run watch
```

The API is mounted at `http://localhost:5000/api/v1` by default. The Backend reads `Backend/src/config/.env.dev`. Set the following variables there using your own local values:

```dotenv
PORT=5000
NODE_ENV=development
CONNECTION_URL=mongodb://127.0.0.1:27017/UniTrade
ACCESS_TOKEN_SECRET=replace-with-a-long-random-secret
REFRESH_TOKEN_SECRET=replace-with-another-long-random-secret
ENCRYPTION_KEY=replace-with-a-long-random-encryption-key
SALT=12
ACCESS_TOKEN_EXPIRES_IN=1800
REFRESH_TOKEN_EXPIRES_IN=13536000
```

Do not commit `.env.dev` or share real secrets.

## 2. Configure and run the Frontend

Copy `.env.example` to `.env` in the Frontend directory and set the API URL if it differs from the local default:

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Then run:

```bash
npm install
npm run dev
```

Use Node.js `22.22.0` or newer for the installed `react-router` dependency's declared engine requirement.

## 3. Current Integration Coverage

- Register and login; the frontend stores the access and refresh tokens returned by the Backend.
- The API client sends `Authorization: Bearer <access_token>` and attempts one access-token refresh after an unauthorized response.
- Load and update the logged-in user's profile.
- Load active categories and listings; search, category, and price filters are sent to the Backend.
- Create, edit, archive, and view listings.
- Add, view, remove, and clear cart entries.
- Read, create, update, and delete listing reviews.

## 4. Backend Constraints to Keep in Mind

- Listing images can be uploaded with `POST /api/v1/listings/images`. The endpoint requires `Authorization: Bearer <access_token>` for a user with the `student` role. Send files as `multipart/form-data`, using the field name `images`; up to 5 files are accepted, each up to 5 MiB. Allowed MIME types and matching extensions are JPG/JPEG (`image/jpeg`), PNG (`image/png`), and WEBP (`image/webp`).

  Example successful response (`201 Created`):

  ```json
  {
    "message": "Images uploaded successfully",
    "data": {
      "images": [
        "http://localhost:5000/uploads/listings/123e4567-e89b-12d3-a456-426614174000.jpg"
      ]
    }
  }
  ```

  The returned `data.images` URLs can be sent in the listing's `images` array when creating or updating a listing.
- Categories must already exist and be active. The category creation endpoint is restricted to users with the `moderator` role; newly registered users default to `student`.
- Cart entries are unique per user/listing. The Backend does not support quantity updates or checkout/payment.
- Favorites, orders, seller messaging/contact, and checkout endpoints are not present in the supplied Backend, so the frontend does not simulate them as completed features.
- Listing and review endpoints require authentication. The category read endpoints are public.
- “My Listings” uses `GET /listings?mine=true`. The Backend filters active listings to the authenticated user's own listings; there is no separate “my listings” endpoint.

## 5. API Base Paths Used

| Feature | Method | Endpoint |
|---|---|---|
| Register | POST | `/auth/signup` |
| Login | POST | `/auth/login` |
| Refresh token | POST | `/auth/refresh` |
| Get profile | GET | `/users/profile` |
| Update profile | PATCH | `/users/profile` |
| List categories | GET | `/categories` |
| List listings | GET | `/listings` |
| Upload listing images | POST | `/listings/images` |
| Get listing | GET | `/listings/:listingId` |
| Create listing | POST | `/listings` |
| Update listing | PATCH | `/listings/:listingId` |
| Archive listing | DELETE | `/listings/:listingId` |
| Get listing reviews | GET | `/reviews/listing/:listingId` |
| Create review | POST | `/reviews/listing/:listingId` |
| Update review | PATCH | `/reviews/:reviewId` |
| Delete review | DELETE | `/reviews/:reviewId` |
| Get cart | GET | `/cart` |
| Add cart entry | POST | `/cart/:listingId` |
| Remove cart entry | DELETE | `/cart/:listingId` |
| Clear cart | DELETE | `/cart` |
