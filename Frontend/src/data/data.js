import { BookOpen, Laptop, NotebookText, Headphones, LayoutGrid } from "lucide-react";

export const categories = [
  { id: "textbooks", label: "Textbooks", icon: BookOpen },
  { id: "electronics", label: "Electronics", icon: Laptop },
  { id: "supplies", label: "Study Supplies", icon: NotebookText },
  { id: "accessories", label: "Accessories", icon: Headphones },
  { id: "others", label: "Others", icon: LayoutGrid },
];

export const items = [
  { id: 1, title: "Database Systems Textbook", category: "textbooks", price: 250, rating: 4.8, reviews: 120, image: "", description: "Complete reference for SQL, normalization and database design. Good condition." },
  { id: 2, title: "Calculus Early Transcendentals", category: "textbooks", price: 300, rating: 4.7, reviews: 98, image: "", description: "Calculus notes and exercises included, covers limits, derivatives and integrals." },
  { id: 3, title: "Linear Algebra Done Right", category: "textbooks", price: 280, rating: 4.6, reviews: 75, image: "", description: "Vector spaces, linear maps and eigenvalues explained clearly." },
  { id: 4, title: "Computer Networks", category: "textbooks", price: 320, rating: 4.9, reviews: 62, image: "", description: "TCP/IP, routing and network security. Highlighted chapters." },
  { id: 5, title: "Wireless Headphones", category: "accessories", price: 450, rating: 4.5, reviews: 40, image: "", description: "Bluetooth headphones with noise cancelling, battery lasts 20 hours." },
];


const resolveCategory = (value = "") => {
  const v = String(value).trim().toLowerCase();
  const found = categories.find(
    (c) => c.id === v || c.label.toLowerCase() === v
  );
  return found ? found.id : "others";
};

export function getAllItems() {
  let mine = [];
  try {
    mine = JSON.parse(localStorage.getItem("unitrade_products")) || [];
  } catch {
    mine = [];
  }
  const normalized = mine.map((p) => ({
    id: p.id,
    title: p.name,
    category: resolveCategory(p.category),
    price: Number(p.price),
    rating: 0,
    reviews: 0,
    image: "",
    description: p.description || "",
  }));
  return [...normalized, ...items];
}


export function matchesQuery(item, query) {
  const tokens = String(query).toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;

  const cat = categories.find((c) => c.id === item.category);
  const haystack = [
    item.title,
    item.category,
    cat?.label,
    item.description,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return tokens.some((t) => haystack.includes(t));
}

export function getProductReviewSummary(productId) {
  try {
    const reviews = JSON.parse(
      localStorage.getItem("unitrade_reviews")
    ) || [];

    const productReviews = reviews.filter(
      (review) => String(review.productId) === String(productId)
    );

    if (productReviews.length === 0) {
      return null;
    }

    const average =
      productReviews.reduce(
        (total, review) => total + Number(review.rating),
        0
      ) / productReviews.length;

    return {
      rating: Number(average.toFixed(1)),
      reviews: productReviews.length,
    };
  } catch {
    return null;
  }
}
