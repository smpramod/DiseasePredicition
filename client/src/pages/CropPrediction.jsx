// src/pages/CropPrediction.jsx
import React, { useState, useEffect } from "react";
import API from "../api";
import MessageBox from "../components/MessageBox";
import BottomNav from "../components/BottomNav";
import { useNavigate } from "react-router-dom";

export default function CropPrediction() {
  const [formData, setFormData] = useState({
    N: "", P: "", K: "",
    temperature: "", humidity: "",
    ph: "", rainfall: "",
    state: "", district: ""
  });
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem("token")) navigate("/");
  }, [navigate]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);
    setResult(null);

    try {
      const res = await API.post("/predict/crop", formData);
      setResult(res.data);
    } catch (err) {
      setMessage("Prediction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <h4 className="mb-3 text-center">🌾 Crop Prediction</h4>
      <form onSubmit={handleSubmit}>
        {Object.keys(formData).map((key) => (
          <div className="mb-2" key={key}>
            <input
              type="text"
              className="form-control"
              placeholder={key.toUpperCase()}
              name={key}
              value={formData[key]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button className="btn btn-primary w-100 mt-2" disabled={loading}>
          {loading ? "Predicting..." : "Predict Crop"}
        </button>
      </form>

      {message && <MessageBox type="error" message={message} />}
      
      
      {result && (
  <div className="result-card">
    <h5 className="mb-3">🌾 Crop Recommendation</h5>

    <div className="top-crop">
      <span className="badge bg-success">Best Choice</span>
      <h4>{result.predictions[0].crop}</h4>
      <p className="confidence">
        Confidence: {(result.predictions[0].confidence * 100).toFixed(1)}%
      </p>
    </div>

    <hr />

    <h6>Other Suitable Crops</h6>
    {result.predictions.slice(1).map((item, idx) => (
      <div key={idx} className="alt-crop">
        <span>{item.crop}</span>
        <span>{(item.confidence * 100).toFixed(1)}%</span>
      </div>
    ))}

    <div className="short-term">
      <h6>Short-Term Suggestions</h6>
      {result.short_term_suggestions.map((c, i) => (
        <span key={i} className="chip">{c}</span>
      ))}
    </div>
  </div>
)}

      <BottomNav />
    </div>
  );
}

