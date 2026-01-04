// src/components/BottomNav.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import "./BottomNav.css";

export default function BottomNav() {
  return (
    <nav className="bottom-nav bg-light border-top fixed-bottom py-2">
      <div className="d-flex justify-content-around">
        <NavLink to="/dashboard" className="nav-link">🏠 Home</NavLink>
        <NavLink to="/history" className="nav-link">📜 History</NavLink>
        <NavLink to="/download" className="nav-link">⬇️ Download</NavLink>
      </div>
    </nav>
  );
}
