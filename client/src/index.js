import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// ✅ Bootstrap global styling import
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
