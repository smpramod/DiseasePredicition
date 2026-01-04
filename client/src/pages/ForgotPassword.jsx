/*
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { Form, Button, Container } from 'react-bootstrap';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/forgot-password', { email });
      setMessage(res.data.message || 'Email sent successfully!');
    } catch (err) {
      setMessage(err.response?.data?.error || 'Error sending reset link');
    }
  };

  return (
    <Container className="container">
      <h2 className="text-center mb-4">Forgot Password</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Control
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>
        <Button type="submit" className="w-100 btn btn-warning">
          Send Reset Link
        </Button>
        <div className="text-center mt-3">
          <Link to="/">Back to Login</Link>
        </div>
        {message && <p className="text-center mt-3 text-danger">{message}</p>}
      </Form>
    </Container>
  );
}
*/
// src/pages/ForgotPassword.jsx
import React, { useState } from "react";
import API from "../api";
import MessageBox from "../components/MessageBox";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("info");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/forgot-password", { email });
      setType("success");
      setMessage(res.data.message || "Reset link sent to your email");
    } catch (err) {
      setType("error");
      setMessage(err.response?.data?.error || "Error sending reset email");
    }
  };

  return (
    <div className="container py-4">
      <h4 className="mb-3 text-center">Forgot Password</h4>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your registered email"
          className="form-control mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn btn-primary w-100">Send Reset Link</button>
      </form>
      <MessageBox type={type} message={message} />
    </div>
  );
}
