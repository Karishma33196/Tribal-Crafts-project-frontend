import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="card">

      <img 
        src={product.imageUrl || "/images/warli_painting.png"} 
        alt={product.name} 
        onError={(e) => { e.target.onerror = null; e.target.src = "/images/warli_painting.png" }}
      />

      <div style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
        <h3 style={{ margin: "0 0 10px 0" }}>{product.name}</h3>
        <p style={{ fontWeight: "bold", color: "var(--accent)", marginBottom: "15px" }}>₹{product.price}</p>
      </div>

      <Link to={`/product/${product.id}`} style={{
        display: "block",
        textAlign: "center",
        backgroundColor: "var(--accent)",
        color: "#fff",
        padding: "10px",
        borderRadius: "6px",
        fontWeight: "600",
        marginTop: "auto"
      }}>
        View Details
      </Link>

    </div>
  );
}

export default ProductCard;