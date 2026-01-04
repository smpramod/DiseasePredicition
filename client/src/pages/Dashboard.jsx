import React from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <>
      {/* Top Header */}
      <div className="bg-white shadow-sm px-4 py-3 d-flex justify-content-between align-items-center">
        <h4 className="mb-0 fw-bold">Smart Crop Dashboard</h4>
        <button className="btn btn-outline-danger btn-sm">Logout</button>
      </div>

      {/* Main Content */}
      <div className="container py-5">
        {/* Primary Actions */}
        <div className="mb-5">
          <h6 className="text-uppercase text-muted mb-3">Primary Actions</h6>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card shadow border-0 rounded-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold">🌾 Crop Prediction</h5>
                  <p className="text-muted">
                    Find the best crop based on soil and climate data.
                  </p>
                  <button
                    className="btn btn-primary w-100"
                    onClick={() => navigate("/crop")}
                  >
                    Predict Crop
                  </button>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card shadow border-0 rounded-4 h-100">
                <div className="card-body">
                  <h5 className="fw-semibold">🧪 Disease Detection</h5>
                  <p className="text-muted">
                    Upload or capture leaf image to detect plant disease.
                  </p>
                  <button
                    className="btn btn-success w-100"
                    onClick={() => navigate("/disease")}
                  >
                    Detect Disease
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div>
          <h6 className="text-uppercase text-muted mb-3">Insights & Reports</h6>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <h6 className="fw-semibold">📜 Prediction History</h6>
                  <p className="text-muted">
                    View all past crop & disease predictions.
                  </p>
                  <button
                    className="btn btn-outline-dark w-100"
                    onClick={() => navigate("/history")}
                  >
                    View History
                  </button>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                  <h6 className="fw-semibold">⬇️ Download Reports</h6>
                  <p className="text-muted">
                    Export prediction history as formatted PDF.
                  </p>
                  <button
                    className="btn btn-outline-primary w-100"
                    onClick={() => navigate("/history")}
                  >
                    Download PDF
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-muted small mt-5">
          SmartCrop © 2025 • AI-Driven Agriculture Intelligence
        </div>
      </div>

      <BottomNav />
    </>
  );
}
