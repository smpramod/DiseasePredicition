// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import CropPrediction from "./pages/CropPrediction";
import DiseasePrediction from "./pages/DiseasePrediction";
import History from "./pages/History";
import DownloadHistory from "./pages/DownloadHistory";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/crop" element={<CropPrediction />} />
        <Route path="/disease" element={<DiseasePrediction />} />
        <Route path="/history" element={<History />} />
        <Route path="/download" element={<DownloadHistory />} />
      </Routes>
    </Router>
  );
}

export default App;
