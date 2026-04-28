import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Cart() {
  const [cart, setCart] = useState([]);
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/cart/${userId}`)
      .then(res => setCart(res.data))
      .catch((err) => {
        console.error("Error loading cart", err);
      });
  }, [userId]);

  const removeItem = async (id) => {
    try {
      await API.delete(`/cart/${id}`);
      setCart(cart.filter(i => i.id !== id));
    } catch (err) {
      alert("Failed to remove item");
    }
  };

  const placeOrder = async () => {
    try {
      await API.post(`/orders/place/${userId}`);
      alert("Order placed successfully!");
      setCart([]);
      navigate("/orders");
    } catch (err) {
      alert("Failed to place order");
      console.error(err);
    }
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  return (
    <div className="container">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {cart.map(item => (
              <div key={item.id} className="card" style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ margin: "0 0 5px 0" }}>{item.product.name}</h4>
                  <p style={{ margin: 0 }}>₹{item.product.price} x {item.quantity}</p>
                </div>
                <button onClick={() => removeItem(item.id)} style={{ backgroundColor: "#ff4d4f" }}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "30px", padding: "20px", borderTop: "2px solid var(--border)" }}>
            <h3>Total: ₹{calculateTotal()}</h3>
            <button onClick={placeOrder} style={{ width: "100%", padding: "15px", fontSize: "18px", marginTop: "10px" }}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;