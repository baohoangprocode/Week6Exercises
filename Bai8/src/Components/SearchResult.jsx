import React from "react";
import { useSearch } from "./SearchContext";

const SearchResult = () => {
  const { results, loading, error } = useSearch();

  if (loading)
    return <p style={{ textAlign: "center" }}>🔍 Đang tìm kiếm...</p>;
  if (error) return <p style={{ color: "red" }}>❌ {error}</p>;

  return (
    <div style={{ marginTop: "10px" }}>
      <p>
        Tìm thấy <strong>{results.length}</strong> kết quả
      </p>
      <ul style={{ padding: 0 }}>
        {results.map((post) => (
          <li
            key={post.id}
            style={{
              listStyle: "none",
              padding: "15px",
              borderBottom: "1px solid #eee",
              background: "#f9f9f9",
              marginBottom: "10px",
              borderRadius: "5px",
            }}
          >
            <h4 style={{ margin: "0 0 5px 0", textTransform: "capitalize" }}>
              {post.title}
            </h4>
            <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>
              {post.body.substring(0, 100)}...
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchResult;
