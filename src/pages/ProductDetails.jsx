import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    API.get(`/products/${id}`)
      .then(res => setProduct(res.data));

    API.get(`/reviews/product/${id}`)
      .then(res => setReviews(res.data))
      .catch(err => console.error("Could not load reviews", err));
  }, [id]);

  const addToCart = async () => {
    if (!userId) return alert("Please login to add to cart");

    await API.post("/cart/add", null, {
      params: {
        customerId: userId,
        productId: product.id,
        quantity: 1,
      },
    });

    alert("Added to cart");
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!userId) return alert("Please login to submit a review");

    try {
      const res = await API.post("/reviews", newReview, {
        params: {
          customerId: userId,
          productId: product.id
        }
      });
      setReviews([...reviews, res.data]);
      setNewReview({ rating: 5, comment: "" });
      alert("Review submitted successfully!");
    } catch (err) {
      alert("Failed to submit review");
      console.error(err);
    }
  };

  if (!product) return <h3>Loading...</h3>;

  return (
    <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div className="card" style={{ maxWidth: "600px", width: "100%", alignItems: "center" }}>
        <h2>{product.name}</h2>
        <img 
          src={product.imageUrl || "/images/warli_painting.png"} 
          onError={(e) => { e.target.onerror = null; e.target.src = "/images/warli_painting.png" }}
          style={{ width: "100%", maxHeight: "400px", objectFit: "cover", borderRadius: "8px" }} 
          alt={product.name} 
        />
        <p style={{ marginTop: "20px", fontSize: "1.1rem" }}>{product.description}</p>
        <h3 style={{ color: "var(--accent)", fontSize: "1.8rem" }}>₹{product.price}</h3>

        <button onClick={addToCart} style={{ width: "100%", padding: "15px", fontSize: "18px", marginTop: "20px" }}>
          Add to Cart
        </button>
      </div>

      <div className="card" style={{ maxWidth: "600px", width: "100%", marginTop: "30px", alignItems: "stretch" }}>
        <h3>Customer Reviews</h3>

        <div style={{ marginBottom: "20px" }}>
          {reviews.length === 0 ? (
            <p>No reviews yet. Be the first to review!</p>
          ) : (
            reviews.map(rev => (
              <div key={rev.id} style={{ padding: "10px", borderBottom: "1px solid var(--border)" }}>
                <strong>{rev.customer?.name || "Customer"}</strong> - Rating: {rev.rating}/5
                <p>{rev.comment}</p>
              </div>
            ))
          )}
        </div>

        <h4>Leave a Review</h4>
        <form onSubmit={submitReview} style={{ margin: 0, maxWidth: "100%", padding: 0, border: "none" }}>
          <select 
            value={newReview.rating} 
            onChange={e => setNewReview({ ...newReview, rating: e.target.value })}
            style={{ marginBottom: "10px" }}
          >
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
          
          <textarea 
            placeholder="Write your review here..."
            value={newReview.comment}
            onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
            required
            style={{ padding: "10px", borderRadius: "4px", border: "1px solid var(--border)", minHeight: "80px", marginBottom: "10px", fontFamily: "var(--sans)" }}
          />
          
          <button type="submit">Submit Review</button>
        </form>
      </div>
    </div>
  );
}

export default ProductDetails;