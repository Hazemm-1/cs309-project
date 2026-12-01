
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getAllItems } from "../../data/data";

function ReviewsPage() {
  const { productId } = useParams();

  const product = getAllItems().find(
    (item) => String(item.id) === String(productId)
  );

  const [allReviews, setAllReviews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("unitrade_reviews")) || [];
    } catch {
      return [];
    }
  });

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "unitrade_reviews",
      JSON.stringify(allReviews)
    );
  }, [allReviews]);

  const reviews = allReviews.filter(
    (review) => String(review.productId) === String(productId)
  );

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !comment.trim()) {
      alert("Please enter your name and review.");
      return;
    }

    const newReview = {
      id: Date.now(),
      productId,
      name: name.trim(),
      rating,
      comment: comment.trim(),
    };

    // setAllReviews((previousReviews) => [
    //   newReview,
    //   ...previousReviews,
    // ]);
const updatedReviews = [newReview, ...allReviews];

setAllReviews(updatedReviews);

localStorage.setItem(
  "unitrade_reviews",
  JSON.stringify(updatedReviews)
);

window.dispatchEvent(
  new Event("unitrade-reviews-updated")
);
    setName("");
    setRating(5);
    setComment("");

    alert("Your review has been added successfully!");
  };

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + Number(review.rating),
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  if (!product) {
    return (
      <div className="reviews-page">
        <div className="reviews-container">
          <h2>Product not found</h2>
          <p>We couldn't find this product.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="reviews-page">
      <div className="reviews-container">
        <h1>Reviews</h1>
        <h2>{product.title}</h2>

        <div className="rating-summary">
          <h2>{averageRating} / 5</h2>
          <p>⭐ Average Rating</p>
          <span>{reviews.length} Reviews</span>
        </div>

        <div className="add-review">
          <h2>Write a Review</h2>

          <form onSubmit={handleSubmit}>
            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <label>Your Rating</label>
            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className={star <= rating ? "star active" : "star"}
                  onClick={() => setRating(star)}
                >
                  ★
                </button>
              ))}
            </div>

            <label>Your Comment</label>
            <textarea
              placeholder="Write your experience..."
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              rows="4"
            />

            <button type="submit" className="submit-review">
              Submit Review
            </button>
          </form>
        </div>

        <div className="reviews-list">
          <h2>Customer Reviews</h2>

          {reviews.length === 0 ? (
            <p>No reviews yet. Be the first to review!</p>
          ) : (
            reviews.map((review) => (
              <div className="review-card" key={review.id}>
                <h3>{review.name}</h3>

                <div className="review-rating">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </div>

                <p>{review.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ReviewsPage;
