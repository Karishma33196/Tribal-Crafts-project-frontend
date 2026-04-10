import { useEffect, useState } from "react";
import API from "../api/axios";

function Cart() {
  const [cart, setCart] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    API.get(`/cart/${userId}`)
      .then(res => setCart(res.data));
  }, []);

  const removeItem = async (id) => {
    await API.delete(`/cart/${id}`);
    setCart(cart.filter(i => i.id !== id));
  };

  return (
    <div>
      <h2>Your Cart</h2>

      {cart.map(item => (
        <div key={item.id}>
          {item.product.name} - ₹{item.product.price}

          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Cart;