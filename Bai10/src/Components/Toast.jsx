import React from "react";
import { useNotification } from "../Contexts/NotificationContext";

export const Toast = () => {
  const { toast } = useNotification();
  if (!toast) return null;

  const bg =
    toast.type === "error"
      ? "#e74c3c"
      : toast.type === "info"
        ? "#3498db"
        : "#2ecc71";

  return (
    <div
      style={{
        position: "fixed",
        top: 20,
        right: 20,
        background: bg,
        color: "white",
        padding: "15px 25px",
        borderRadius: "8px",
        zIndex: 9999,
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      }}
    >
      {toast.message}
    </div>
  );
};
