import React, { useState, useEffect } from "react";
import { useSearch } from "./SearchContext";

const SearchInput = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { searchApi } = useSearch();

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      searchApi(searchTerm);
    }, 600);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, searchApi]); // Đã thêm searchApi vào đây để chiều lòng ESLint

  return (
    <div style={{ marginBottom: "20px", width: "100%" }}>
      <input
        type="text"
        placeholder="Tìm kiếm bài viết (vd: 'qui', 'est')..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "12px",
          width: "100%",
          boxSizing: "border-box",
          borderRadius: "8px",
          border: "1px solid #3498db",
          fontSize: "16px",
        }}
      />
    </div>
  );
};

export default SearchInput;
