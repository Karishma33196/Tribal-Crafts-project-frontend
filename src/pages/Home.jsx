import { useEffect, useState } from "react";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products")
      .then(res => setProducts(res.data))
      .catch((err) => {
        console.error("Error loading products", err);
        alert("Error loading products");
      });
  }, []);

  return (
    <div className="container">
      <h2>Featured Tribal Products</h2>

      <div className="grid">
        {products.length === 0 ? (
          <p>No products available. Please ensure your backend is running.</p>
        ) : (
          products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))
        )}
      </div>
    </div>
  );
}

export default Home;