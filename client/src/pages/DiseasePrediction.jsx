// src/pages/DiseasePrediction.jsx
/*
import React, { useState } from "react";
import API from "../api/api";
import MessageBox from "../components/MessageBox";
import BottomNav from "../components/BottomNav";

export default function DiseasePrediction() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => setImage(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const form = new FormData();
      form.append("image", image);
      const res = await API.post("/predict/disease", form, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setResult(res.data);
    } catch (err) {
      setMessage("Prediction failed. Try again.");
    }
  };

  result && (
  <div className="card mt-3 shadow-sm border-0 rounded-4">
    <div className="card-body">
      <h5 className="mb-2">🍃 Disease Detection Result</h5>
      <p><strong>Disease:</strong> {result.disease.replaceAll("_", " ")}</p>
      <div className="progress mb-2">
        <div
          className="progress-bar bg-danger"
          style={{ width: `${(result.confidence * 100).toFixed(1)}%` }}
        >
          {(result.confidence * 100).toFixed(1)}%
        </div>
      </div>
      <p><strong>Suggestion:</strong> {result.suggestion}</p>
    </div>
  </div>
);
}
*/
// src/pages/DiseasePrediction.jsx
import React, { useState } from "react";
import API from "../api.js"; // adjust if needed
import BottomNav from "../components/BottomNav";

export default function DiseasePrediction() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => setImage(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setResult(null);
    if (!image) {
      setMessage("Please upload an image first.");
      return;
    }

    try {
      const form = new FormData();
      form.append("image", image);
      const res = await API.post("/predict/disease", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Prediction failed. Try again.");
    }
  };

  return (
    <div className="container py-4">
      <h4 className="mb-3 text-center">🍃 Crop Disease Detection</h4>

      <form onSubmit={handleSubmit} className="mb-3 text-center">
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="form-control mb-3"
        />
        <button type="submit" className="btn btn-success">
          Predict Disease
        </button>
      </form>

      {message && <div className="alert alert-warning">{message}</div>}

      {result && (
  <div className="result-card">
    <h5>🦠 Disease Detection Result</h5>

    <h4 className="mt-3">
      {result.disease.replaceAll("_", " ")}
    </h4>

    <div className="progress mt-3 mb-2">
      <div
        className="progress-bar bg-danger"
        style={{ width: `${result.confidence * 100}%` }}
      >
        {(result.confidence * 100).toFixed(1)}%
      </div>
    </div>

    <div className="alert alert-warning mt-3">
      <strong>Recommendation:</strong><br />
      {result.suggestion}
    </div>
  </div>
)}


      <BottomNav />
    </div>
  );
}
