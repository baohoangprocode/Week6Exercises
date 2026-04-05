import React from "react";
import { useUsers } from "./UserContext";

const UserList = () => {
  const { data, loading, error, fetchUsers } = useUsers();

  // 1. Giao diện lúc đang tải dữ liệu (Loading spinner/text)
  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h3>⏳ Đang tải dữ liệu...</h3>
      </div>
    );
  }

  // 2. Giao diện lúc xảy ra lỗi (Error message)
  if (error) {
    return (
      <div style={{ textAlign: "center", padding: "40px", color: "#e74c3c" }}>
        <h3>❌ Lỗi: {error}</h3>
        <button
          onClick={fetchUsers}
          style={{
            padding: "8px 16px",
            cursor: "pointer",
            borderRadius: "4px",
          }}
        >
          Thử lại
        </button>
      </div>
    );
  }

  // 3. Giao diện lúc đã có dữ liệu (List user)
  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3>Danh sách Người dùng</h3>
        {/* Nút Tải lại để bạn test thử việc gọi lại API */}
        <button
          onClick={fetchUsers}
          style={{
            padding: "5px 15px",
            cursor: "pointer",
            borderRadius: "4px",
            background: "#3498db",
            color: "white",
            border: "none",
          }}
        >
          🔄 Tải lại dữ liệu
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {data.map((user) => (
          <li
            key={user.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              margin: "10px 0",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
            }}
          >
            <strong>{user.name}</strong>
            <p style={{ margin: "5px 0 0 0", color: "#666" }}>
              📧 {user.email}
            </p>
            <p style={{ margin: "5px 0 0 0", color: "#666" }}>
              🌍 {user.website}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
