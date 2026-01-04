/*
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import { Form, Button, Container } from 'react-bootstrap';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/login', { email, password });
      localStorage.setItem('token', res.data.token);
      setMessage('Login successful!');
      setTimeout(() => navigate('/dashboard'), 1000);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Login failed');
    }
  };

  return (
    <Container className="container">
      <h2 className="text-center mb-4">SmartCrop Login</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Control
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Control
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Form.Group>
        <Button type="submit" className="w-100 btn btn-primary">
          Login
        </Button>
        <div className="text-center mt-3">
          <Link to="/forgot-password">Forgot Password?</Link><br/>
          <Link to="/register">Create New Account</Link>
        </div>
        {message && <p className="text-center mt-3 text-danger">{message}</p>}
      </Form>
    </Container>
  );
}
*/
// src/pages/Login.jsx import API from "../api/api";
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import API from "../api";

import MessageBox from "../components/MessageBox";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [type, setType] = useState("info");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await API.post("/auth/login", form);
      setType("success");
      setMessage("Login successful");
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (err) {
      setType("error");
      setMessage(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="container py-4">
      <h4 className="mb-3 text-center">Welcome Back</h4>
      <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="form-control mb-2" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="form-control mb-3" />
        <button className="btn btn-success w-100">Login</button>
      </form>
      <div className="text-center mt-3">
        <Link to="/forgot-password">Forgot Password?</Link><br />
        <Link to="/register">Create New Account</Link>
      </div>
      <MessageBox type={type} message={message} />
    </div>
  );
}
