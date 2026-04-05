/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext, useCallback } from "react";

const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Bọc hàm searchApi bằng useCallback để tránh việc hàm bị tạo lại (re-create) sau mỗi lần render
  const searchApi = useCallback(async (query) => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?title_like=${query}`,
      );

      if (!response.ok) throw new Error("Lỗi khi kết nối với máy chủ");

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []); // Mảng rỗng báo hiệu hàm này chỉ tạo 1 lần duy nhất

  return (
    <SearchContext.Provider value={{ results, loading, error, searchApi }}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => useContext(SearchContext);
