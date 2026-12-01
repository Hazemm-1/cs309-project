
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Heart, Star } from "lucide-react";
import { getProductReviewSummary } from "../../data/data";

export default function ItemCard({ item, onAdd }) {
  const [reviewSummary, setReviewSummary] = useState(
    () => getProductReviewSummary(item.id)
  );

  useEffect(() => {
    const updateReviews = () => {
      setReviewSummary(getProductReviewSummary(item.id));
    };

    window.addEventListener("unitrade-reviews-updated", updateReviews);
    window.addEventListener("storage", updateReviews);

    return () => {
      window.removeEventListener("unitrade-reviews-updated", updateReviews);
      window.removeEventListener("storage", updateReviews);
    };
  }, [item.id]);

  const ratingData = reviewSummary || {
    rating: item.rating,
    reviews: item.reviews,
  };

  return (
    <article className="ut-card">
      <div className="ut-cover">
        {item.image ? (
          <img src={item.image} alt={item.title} />
        ) : (
          <span className="p-2">{item.title}</span>
        )}

        <a className="ut-heart" aria-label="Add to wishlist">
          <Heart color="red" />
        </a>
      </div>

      <h6>{item.title}</h6>

      <div className="ut-price">{item.price} EGP</div>

      <div className="ut-rating">
        {ratingData.reviews > 0 ? (
          <>
            <Star color="yellow" />
            {ratingData.rating}
            <small>({ratingData.reviews})</small>
          </>
        ) : (
          <small>No reviews yet</small>
        )}
      </div>

      <button
        className="ut-btn ut-btn-primary w-100"
        onClick={() => onAdd?.(item)}
      >
        Add to Cart
      </button>

      <Link
        to={`/reviews/${item.id}`}
        className="ut-btn ut-btn-primary w-100"
      >
        Add Review
      </Link>
    </article>
  );
}
