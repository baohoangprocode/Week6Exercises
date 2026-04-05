import React from "react";
import { CartProvider } from "./Components/CartContext";
import ProductList from "./Components/ProductList";
import Cart from "./Components/Cart";

const App = () => {
  return (
    <CartProvider>
      <div
        style={{
          fontFamily: "Arial, sans-serif",
          maxWidth: "900px",
          margin: "30px auto",
        }}
      >
        <h2 style={{ textAlign: "center" }}>
          Bài 5: Shopping Cart Global State
        </h2>
        <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
          <ProductList />
          <Cart />
        </div>
      </div>
    </CartProvider>
  );
};

export default App;
