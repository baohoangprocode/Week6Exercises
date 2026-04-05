import React from "react";
import { NotificationProvider } from "./Components/NotificationContext";
import NotificationContainer from "./Components/NotificationContainer";
import ButtonTrigger from "./Components/ButtonTrigger";

const App = () => {
  return (
    <NotificationProvider>
      <div
        style={{
          fontFamily: "Arial, sans-serif",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h2>Bài 6: Notification System (Toast)</h2>
        <p>Bấm nút để kích hoạt thông báo toàn cục</p>
        <ButtonTrigger />

        {/* Container hiển thị thông báo */}
        <NotificationContainer />
      </div>
    </NotificationProvider>
  );
};

export default App;
