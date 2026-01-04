// src/pages/DownloadHistory.jsx
import React from "react";
import BottomNav from "../components/BottomNav";

export default function DownloadHistory() {
  const handleDownload = () => {
    window.open("http://localhost:5000/api/predict/download", "_blank");
  };

  return (
    <div className="container py-4 text-center">
      <h4>📄 Download History</h4>
      <p>Download your past crop and disease predictions as PDF.</p>
      <button className="btn btn-outline-primary" onClick={handleDownload}>
        Download PDF
      </button>
      <BottomNav />
    </div>
  );
}
