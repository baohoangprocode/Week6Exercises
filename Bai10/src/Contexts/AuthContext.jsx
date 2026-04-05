/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext } from "react";
import { useNotification } from "./NotificationContext";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useNotification();

  const login = async (username, password) => {
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, expiresInMins: 60 }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      setUser(data);
      showToast(`Chào mừng ${data.firstName}!`, "success");
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    showToast("Đã đăng xuất", "info");
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
