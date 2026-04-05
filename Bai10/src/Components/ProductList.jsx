import React from "react";
import { useProduct } from "../Contexts/ProductContext";
import { useCart } from "../Contexts/CartContext";

export const ProductList = () => {
  const { products, loading, error } = useProduct();
  const { addToCart } = useCart();

  if (loading) return <div style={{ flex: 2 }}>⏳ Đang tải sản phẩm...</div>;
  if (error)
    return <div style={{ flex: 2, color: "red" }}>❌ Lỗi: {error}</div>;

  return (
    <div style={{ flex: 2, padding: "20px" }}>
      <h3>Danh sách sản phẩm</h3>
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <h4>{p.title}</h4>
            <p style={{ color: "#e74c3c", fontWeight: "bold" }}>${p.price}</p>
            <button
              onClick={() => addToCart(p)}
              style={{
                background: "#2c3e50",
                color: "white",
                padding: "8px",
                border: "none",
                cursor: "pointer",
                width: "100%",
              }}
            >
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
