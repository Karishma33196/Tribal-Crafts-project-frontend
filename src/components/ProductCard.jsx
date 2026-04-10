import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="card">

      <img src={product.imageUrl} alt={product.name} />

      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      <Link to={`/product/${product.id}`}>
        View Details
      </Link>

    </div>
  );
}

export default ProductCard;