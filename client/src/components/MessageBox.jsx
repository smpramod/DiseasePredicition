// src/components/MessageBox.jsx
import React from "react";

export default function MessageBox({ type = "info", message }) {
  if (!message) return null;
  const bg = type === "error" ? "danger" : type === "success" ? "success" : "info";
  return (
    <div className={`alert alert-${bg} mt-3`} role="alert">
      {message}
    </div>
  );
}
