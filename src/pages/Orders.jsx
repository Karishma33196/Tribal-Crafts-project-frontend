import { useEffect, useState } from "react";
import API from "../api/axios";

function Orders() {
  const [orders, setOrders] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    API.get(`/orders/customer/${userId}`)
      .then(res => setOrders(res.data))
      .catch((err) => {
        console.error("Error loading orders", err);
        alert("Error loading orders");
      });
  }, [userId]);

  return (
    <div className="container">
      <h2>Your Orders</h2>

      {orders.length === 0 ? (
        <p>You have no past orders.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {orders.map(order => (
            <div key={order.id} className="card" style={{ padding: "15px" }}>
              <h4>Order #{order.id}</h4>
              <p>Total Amount: ₹{order.totalAmount}</p>
              <p>Status: {order.status}</p>
              <p>Date: {new Date(order.orderDate).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
