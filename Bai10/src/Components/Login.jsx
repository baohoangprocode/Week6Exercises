import React, { useState } from "react";
import { useAuth } from "../Contexts/AuthContext";

export const Login = () => {
  const { login, loading } = useAuth();
  const [username, setUsername] = useState("emilys"); // Tài khoản mẫu
  const [password, setPassword] = useState("emilyspass");

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Đăng nhập để mua hàng</h2>
      <div
        style={{
          display: "inline-flex",
          flexDirection: "column",
          gap: "10px",
          width: "300px",
        }}
      >
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: "10px" }}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "10px" }}
        />
        <button
          onClick={() => login(username, password)}
          disabled={loading}
          style={{
            padding: "10px",
            background: "#3498db",
            color: "white",
            border: "none",
          }}
        >
          {loading ? "Đang xử lý..." : "Đăng nhập"}
        </button>
      </div>
    </div>
  );
};
