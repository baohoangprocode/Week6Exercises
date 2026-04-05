import React from "react";
import { useAuth } from "./AuthContext";

const UserProfile = () => {
  const { user, token, logout, fetchMyProfile, loading } = useAuth();

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #4CAF50",
        borderRadius: "8px",
        width: "400px",
      }}
    >
      <h3 style={{ color: "#4CAF50" }}>
        Chào mừng, {user?.firstName} {user?.lastName}! 🎉
      </h3>

      <div
        style={{
          background: "#eee",
          padding: "10px",
          borderRadius: "4px",
          marginBottom: "15px",
          wordWrap: "break-word",
        }}
      >
        <strong>Token của bạn:</strong>
        <p style={{ fontSize: "12px", color: "#555" }}>
          {token.substring(0, 60)}...
        </p>
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={fetchMyProfile}
          disabled={loading}
          style={{
            padding: "8px 15px",
            background: "#f39c12",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "4px",
          }}
        >
          {loading ? "Đang tải..." : "Gọi API bảo mật (Lấy Profile)"}
        </button>

        <button
          onClick={logout}
          style={{
            padding: "8px 15px",
            background: "#e74c3c",
            color: "white",
            border: "none",
            cursor: "pointer",
            borderRadius: "4px",
          }}
        >
          Đăng xuất
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
