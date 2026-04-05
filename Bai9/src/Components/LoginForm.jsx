import React, { useState } from "react";
import { useAuth } from "./AuthContext";

const LoginForm = () => {
  // Tài khoản mẫu của DummyJSON
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const { login, loading, error } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, password);
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        width: "300px",
      }}
    >
      <h3>Đăng nhập Hệ thống</h3>
      {error && <p style={{ color: "red", fontSize: "14px" }}>❌ {error}</p>}

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Tên đăng nhập"
          style={{ padding: "8px" }}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Mật khẩu"
          style={{ padding: "8px" }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "10px",
            background: "#3498db",
            color: "white",
            border: "none",
            cursor: loading ? "wait" : "pointer",
          }}
        >
          {loading ? "Đang xử lý..." : "Đăng nhập"}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
