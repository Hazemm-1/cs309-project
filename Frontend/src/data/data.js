// Product and category data now comes from the Backend API.
// This module only contains small presentation helpers for reusable components.
export function matchesQuery(item, query) {
  const value = String(query || "").trim().toLowerCase();
  if (!value) return true;
  return [item?.title, item?.description, item?.category]
    .filter(Boolean)
    .join(" ")
    .toLowerCase()
    .includes(value);
}

export function getListingImage(listing) {
  return listing?.images?.[0] || "";
}
