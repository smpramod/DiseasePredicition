// client/src/pages/History.jsx
/*
import React, { useEffect, useState } from 'react';
import API from '../api';
import BottomNav from '../components/BottomNav';

export default function History(){
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetch = async () => {
    try {
      const res = await API.get('/predict/history'); // optional userId param supported
      setItems(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{ fetch(); }, []);

  const downloadPdf = async () => {
    try {
      const resp = await API.get('/predict/download', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([resp.data], { type: 'application/pdf' }));
      const a = document.createElement('a');
      a.href = url; a.download = 'history.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container py-4">
      <h4>Prediction History</h4>
      {loading ? <p>Loading...</p> : (
        <>
          <button className="btn btn-outline-primary mb-3" onClick={downloadPdf}>Download PDF</button>
          {items.length === 0 && <p>No history</p>}
          {items.map(it => (
            <div className="card mb-2" key={it._id}>
              <div className="card-body">
                <small className="text-muted">{new Date(it.createdAt).toLocaleString()}</small>
                <h6 className="mt-2">{it.type.toUpperCase()}</h6>
                <pre style={{whiteSpace:'pre-wrap',fontSize:'12px'}}>{JSON.stringify(it.result,null,2)}</pre>
              </div>
            </div>
          ))}
        </>
      )}
      <BottomNav />
    </div>
  );
}
*/
/*
// src/pages/History.jsx
import React, { useEffect, useState } from "react";
import API from "../api/api";
import BottomNav from "../components/BottomNav";

export default function History() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    (async () => {
      const res = await API.get("/predict/history");
      setItems(res.data);
    })();
  }, []);

  return (
    <div className="container py-4">
      <h4 className="text-center mb-3">📜 Prediction History</h4>
      <ul className="list-group">
        {items.map((item, idx) => (
          <li key={idx} className="list-group-item">
            <strong>Type:</strong> {item.type}<br/>
            <strong>Result:</strong> {JSON.stringify(item.result)}
          </li>
        ))}
      </ul>
      <BottomNav />
    </div>
  );
}
*/
// client/src/pages/History.jsx
import React, { useEffect, useState } from "react";
import API from "../api";
import BottomNav from "../components/BottomNav";

export default function History() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await API.get("/predict/history");
        setItems(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const downloadPdf = async () => {
    try {
      const resp = await API.get("/predict/download", {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(
        new Blob([resp.data], { type: "application/pdf" })
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = "SmartCrop_History.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="history-page">
      <div className="history-header">
        <h4>📜 Prediction History</h4>
        <button className="btn btn-outline-primary btn-sm" onClick={downloadPdf}>
          Download PDF
        </button>
      </div>

      {loading ? (
        <p className="text-center mt-4">Loading history...</p>
      ) : items.length === 0 ? (
        <p className="text-center mt-4">No predictions found.</p>
      ) : (
        <div className="timeline">
          {items.map((it, idx) => (
            <div key={it._id} className="timeline-item">
              <div className="timeline-top">
                <span
                  className={`type-badge ${
                    it.type === "disease" ? "disease" : "crop"
                  }`}
                >
                  {it.type.toUpperCase()}
                </span>
                <span className="timeline-date">
                  {new Date(it.createdAt).toLocaleString()}
                </span>
              </div>

              {it.type === "crop" ? (
                <div className="timeline-content">
                  <h6>🌾 Crop Prediction</h6>
                  {it.result.predictions.map((p) => (
                    <div key={p.crop} className="confidence-row">
                      <span>{p.crop}</span>
                      <div className="progress w-50">
                        <div
                          className="progress-bar bg-success"
                          style={{
                            width: `${(p.confidence * 100).toFixed(1)}%`,
                          }}
                        >
                          {(p.confidence * 100).toFixed(1)}%
                        </div>
                      </div>
                    </div>
                  ))}
                  <p className="small mt-2">
                    <strong>Suggestions:</strong>{" "}
                    {it.result.short_term_suggestions?.join(", ")}
                  </p>
                </div>
              ) : (
                <div className="timeline-content">
                  <h6>🦠 Disease Detection</h6>
                  <p className="mb-1">
                    <strong>Disease:</strong>{" "}
                    {it.result.disease.replaceAll("_", " ")}
                  </p>
                  <div className="progress mb-2">
                    <div
                      className="progress-bar bg-danger"
                      style={{
                        width: `${(it.result.confidence * 100).toFixed(1)}%`,
                      }}
                    >
                      {(it.result.confidence * 100).toFixed(1)}%
                    </div>
                  </div>
                  <p className="small">
                    <strong>Advice:</strong> {it.result.suggestion}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <BottomNav />
    </div>
  );
}
