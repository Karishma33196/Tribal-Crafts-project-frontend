import { useEffect, useState } from "react";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Jewelry", "Pottery", "Paintings", "Bamboo", "Textiles"];

  useEffect(() => {
    API.get("/products")
      .then(res => setProducts(res.data))
      .catch((err) => {
        console.error("Error loading products", err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || (p.category && p.category.toLowerCase().includes(selectedCategory.toLowerCase()));
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <h2>Featured Tribal Products</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px", justifyContent: "center" }}>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "6px 16px",
              borderRadius: "20px",
              border: "1px solid var(--accent)",
              backgroundColor: selectedCategory === cat ? "var(--accent)" : "transparent",
              color: selectedCategory === cat ? "#fff" : "var(--accent)",
              cursor: "pointer",
              fontWeight: "600",
              transition: "all 0.2s"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: "30px", maxWidth: "400px", marginLeft: "auto", marginRight: "auto" }}>
        <input 
          type="text" 
          placeholder="Search crafts..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: "100%", padding: "10px 15px", boxSizing: "border-box" }}
        />
      </div>

      <div className="grid">
        {isLoading ? (
          <div style={{ textAlign: "center", gridColumn: "1 / -1", padding: "40px" }}>
            <h3 style={{ color: "var(--accent)" }}>Loading Tribal Crafts...</h3>
            <p>Please wait while we wake up the backend (this can take up to 30s on Render's free tier).</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px" }}>
            <h3 style={{ color: "var(--text-h)" }}>No crafts found</h3>
            <p>Try selecting a different category or adjusting your search.</p>
          </div>
        ) : (
          filteredProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))
        )}
      </div>
    </div>
  );
}

export default Home;