/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // Khởi tạo Global State theo đúng cấu trúc yêu cầu
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Hàm fetch dữ liệu từ API
  const fetchUsers = async () => {
    setLoading(true); // Bật trạng thái loading
    setError(null); // Xóa lỗi cũ (nếu có)

    try {
      // Dùng JSONPlaceholder để lấy danh sách user mẫu
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );

      if (!response.ok) {
        throw new Error("Không thể tải dữ liệu từ Server!");
      }

      const result = await response.json();
      setData(result); // Lưu dữ liệu vào state
    } catch (err) {
      setError(err.message); // Lưu thông báo lỗi
    } finally {
      setLoading(false); // Tắt trạng thái loading dù thành công hay thất bại
    }
  };

  // Tự động gọi API 1 lần duy nhất khi ứng dụng vừa chạy (component mount)
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <UserContext.Provider value={{ data, loading, error, fetchUsers }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUsers = () => useContext(UserContext);
