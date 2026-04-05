import React from "react";
import { useNotification } from "./NotificationContext";

const NotificationContainer = () => {
  const { notifications } = useNotification();

  const containerStyle = {
    position: "fixed",
    top: "20px",
    right: "20px",
    zIndex: 1000,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  };

  const getToastStyle = (type) => ({
    padding: "12px 20px",
    borderRadius: "4px",
    color: "white",
    minWidth: "200px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    animation: "slideIn 0.3s ease-out",
    backgroundColor:
      type === "success" ? "#2ecc71" : type === "error" ? "#e74c3c" : "#3498db",
  });

  return (
    <div style={containerStyle}>
      {notifications.map((n) => (
        <div key={n.id} style={getToastStyle(n.type)}>
          {n.message}
        </div>
      ))}
    </div>
  );
};

export default NotificationContainer;
