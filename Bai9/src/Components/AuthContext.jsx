/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Lấy token từ localStorage (nếu có) khi F5 trình duyệt
  const [token, setToken] = useState(
    localStorage.getItem("accessToken") || null,
  );
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Lưu token vào localStorage mỗi khi biến token thay đổi
  useEffect(() => {
    if (token) {
      localStorage.setItem("accessToken", token);
    } else {
      localStorage.removeItem("accessToken");
    }
  }, [token]);

  // Hàm 1: Đăng nhập lấy Token
  const login = async (username, password) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, expiresInMins: 60 }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Đăng nhập thất bại");

      setToken(data.accessToken); // Lưu token
      setUser(data); // Lưu thông tin user luôn từ lúc login
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Hàm 2: Gọi API CẦN AUTH (Bắt buộc phải có token)
  const fetchMyProfile = async () => {
    if (!token) return;
    setLoading(true);
    try {
      // Nhét token vào Header Authorization với chữ Bearer
      const res = await fetch("https://dummyjson.com/auth/me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error("Token hết hạn hoặc không hợp lệ");

      setUser(data);
    } catch (err) {
      console.error(err);
      logout(); // Nếu lỗi (VD: token hết hạn), ép đăng xuất luôn
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ token, user, loading, error, login, logout, fetchMyProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
