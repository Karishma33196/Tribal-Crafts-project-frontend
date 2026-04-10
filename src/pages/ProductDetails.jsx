import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    API.get(`/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);

  const addToCart = async () => {
    const userId = localStorage.getItem("userId");

    await API.post("/cart/add", null, {
      params: {
        customerId: userId,
        productId: product.id,
        quantity: 1,
      },
    });

    alert("Added to cart");
  };

  if (!product) return <h3>Loading...</h3>;

  return (
    <div>
      <h2>{product.name}</h2>
      <img src={product.imageUrl} width="200" />
      <p>{product.description}</p>
      <h3>₹{product.price}</h3>

      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductDetails;