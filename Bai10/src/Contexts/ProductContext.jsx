/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext, useEffect } from "react";
import { useNotification } from "./NotificationContext";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { showToast } = useNotification();

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/products?limit=6");
      if (!res.ok) throw new Error("Lỗi tải sản phẩm");
      const data = await res.json();
      setProducts(data.products);
    } catch (err) {
      setError(err.message);
      showToast("Lỗi tải danh sách sản phẩm!", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider
      value={{ products, loading, error, fetchProducts }}
    >
      {children}
    </ProductContext.Provider>
  );
};
export const useProduct = () => useContext(ProductContext);
