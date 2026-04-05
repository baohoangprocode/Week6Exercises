import React from "react";
import { useCart } from "../Contexts/CartContext";

export const Cart = () => {
  const { cart, removeFromCart, total } = useCart();

  return (
    <div
      style={{
        flex: 1,
        padding: "20px",
        background: "#f9f9f9",
        borderLeft: "2px solid #ddd",
      }}
    >
      <h3>Giỏ hàng ({cart.length})</h3>
      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "10px",
            borderBottom: "1px solid #eee",
            paddingBottom: "10px",
          }}
        >
          <span>
            {item.title} (x{item.qty})
          </span>
          <div>
            <strong>${item.price * item.qty}</strong>
            <button
              onClick={() => removeFromCart(item.id)}
              style={{
                marginLeft: "10px",
                color: "red",
                border: "none",
                background: "none",
                cursor: "pointer",
              }}
            >
              Xóa
            </button>
          </div>
        </div>
      ))}
      <h3 style={{ textAlign: "right", color: "#e74c3c" }}>
        Tổng: ${total.toFixed(2)}
      </h3>
    </div>
  );
};
