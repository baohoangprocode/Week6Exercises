import React from "react";
import { AuthProvider, useAuth } from "./Components/AuthContext";
import LoginForm from "./Components/LoginForm";
import UserProfile from "./Components/UserProfile";

const MainApp = () => {
  const { token } = useAuth();

  // Logic điều hướng: Có token thì hiện Profile, chưa có thì bắt Login
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "50px",
        fontFamily: "Arial",
      }}
    >
      {token ? <UserProfile /> : <LoginForm />}
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <h2 style={{ textAlign: "center", fontFamily: "Arial" }}>
        Bài 9: Auth + API + JWT Token
      </h2>
      <MainApp />
    </AuthProvider>
  );
};

export default App;
