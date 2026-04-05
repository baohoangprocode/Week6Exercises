import React from "react";
import { SearchProvider } from "./Components/SearchContext";
import SearchInput from "./Components/SearchInput";
import SearchResult from "./Components/SearchResult";

const App = () => {
  return (
    <SearchProvider>
      <div
        style={{
          fontFamily: "Arial, sans-serif",
          maxWidth: "500px",
          margin: "50px auto",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", color: "#2c3e50" }}>
          Bài 8: Search Debounce
        </h2>
        <SearchInput />
        <SearchResult />
      </div>
    </SearchProvider>
  );
};

export default App;
