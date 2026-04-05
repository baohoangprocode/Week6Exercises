import React from "react";
import { UserProvider } from "./Components/UserContext";
import UserList from "./Components/UserList";

const App = () => {
  return (
    <UserProvider>
      <div
        style={{
          fontFamily: "Arial, sans-serif",
          maxWidth: "600px",
          margin: "30px auto",
        }}
      >
        <h2>Bài 7: Fetch Users (Global Async)</h2>
        <UserList />
      </div>
    </UserProvider>
  );
};

export default App;
