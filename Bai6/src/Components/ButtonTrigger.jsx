import React from "react";
import { useNotification } from "./NotificationContext";

const ButtonTrigger = () => {
  const { addNotification } = useNotification();

  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <button
        onClick={() => addNotification("Thao tác thành công!", "success")}
        style={{
          padding: "10px",
          cursor: "pointer",
          background: "#2ecc71",
          color: "white",
          border: "none",
        }}
      >
        Hiện Success Toast
      </button>

      <button
        onClick={() => addNotification("Có lỗi xảy ra!", "error")}
        style={{
          padding: "10px",
          cursor: "pointer",
          background: "#e74c3c",
          color: "white",
          border: "none",
        }}
      >
        Hiện Error Toast
      </button>
    </div>
  );
};

export default ButtonTrigger;
