import React from "react";
import { useCart } from "./CartContext";

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, totalPrice } = useCart();

  return (
    <div style={{ flex: 1, padding: "20px", borderLeft: "2px solid #eee" }}>
      <h3>Giỏ hàng của bạn</h3>
      {cartItems.length === 0 ? (
        <p>Giỏ hàng đang trống</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "15px",
                alignItems: "center",
              }}
            >
              <div>
                <strong>{item.name}</strong> <br />
                <small>
                  ${item.price} x {item.quantity}
                </small>
              </div>
              <div>
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span style={{ margin: "0 10px" }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    marginLeft: "15px",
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
          <hr />
          <h4>
            Tổng thanh toán:{" "}
            <span style={{ color: "#e74c3c" }}>${totalPrice}</span>
          </h4>
        </>
      )}
    </div>
  );
};

export default Cart;
