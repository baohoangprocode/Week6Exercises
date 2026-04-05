import React from "react";
import { useCart } from "./CartContext";

const products = [
  { id: 1, name: "iPhone 15 Pro", price: 1000 },
  { id: 2, name: "MacBook Air M2", price: 1200 },
  { id: 3, name: "AirPods Pro 2", price: 250 },
];

const ProductList = () => {
  const { addToCart } = useCart();

  return (
    <div style={{ flex: 1, padding: "20px" }}>
      <h3>Sản phẩm có sẵn</h3>
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
          }}
        >
          <span>
            {p.name} - <strong>${p.price}</strong>
          </span>
          <button
            onClick={() => addToCart(p)}
            style={{
              float: "right",
              cursor: "pointer",
              background: "#2ecc71",
              color: "white",
              border: "none",
              borderRadius: "4px",
              padding: "5px 10px",
            }}
          >
            Thêm vào giỏ
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
