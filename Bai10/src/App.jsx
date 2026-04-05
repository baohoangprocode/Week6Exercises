import React from "react";
// Import Providers
import { NotificationProvider } from "./Contexts/NotificationContext";
import { AuthProvider, useAuth } from "./Contexts/AuthContext";
import { ProductProvider } from "./Contexts/ProductContext";
import { CartProvider } from "./Contexts/CartContext";

// Import Components
import { Toast } from "./Components/Toast";
import { Login } from "./Components/Login";
import { ProductList } from "./Components/ProductList";
import { Cart } from "./Components/Cart";

// Component chứa logic chính của App
const MainApp = () => {
  const { user, logout } = useAuth();

  if (!user) return <Login />;

  return (
    <div>
      {/* Navbar đơn giản */}
      <div
        style={{
          background: "#2c3e50",
          color: "white",
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <h2 style={{ margin: 0 }}>Mini Shop</h2>
        <div>
          <span style={{ marginRight: "15px" }}>Chào, {user.firstName}</span>
          <button
            onClick={logout}
            style={{
              padding: "5px 15px",
              background: "#e74c3c",
              color: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            Đăng xuất
          </button>
        </div>
      </div>

      {/* Body: Sản phẩm & Giỏ hàng */}
      <div style={{ display: "flex", maxWidth: "1000px", margin: "0 auto" }}>
        <ProductList />
        <Cart />
      </div>
    </div>
  );
};

// Khởi tạo các Provider bọc lấy toàn bộ ứng dụng
const App = () => {
  return (
    <NotificationProvider>
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <div style={{ fontFamily: "Arial, sans-serif" }}>
              <Toast />
              <MainApp />
            </div>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </NotificationProvider>
  );
};

export default App;
