/*
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api';
import { Form, Button, Container } from 'react-bootstrap';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/register', { name, email, password });
      setMessage('Registered successfully!');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <Container className="container">
      <h2 className="text-center mb-4">Create Account</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Control
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Form.Group>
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
        <Button type="submit" className="w-100 btn btn-success">
          Register
        </Button>
        <div className="text-center mt-3">
          <Link to="/">Already have an account? Login</Link>
        </div>
        {message && <p className="text-center mt-3 text-danger">{message}</p>}
      </Form>
    </Container>
  );
}
*/
/*
import React, { useState } from "react";
import API from "../api/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await API.post("/auth/register", form);
      setMessage("✅ Registered successfully!");
      console.log(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage(err.response?.data?.error || "❌ Registration failed.");
    }
  };

  return (
    <div className="container py-4">
      <h4 className="mb-3">Register</h4>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} className="form-control mb-2" />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="form-control mb-2" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="form-control mb-2" />
        <button className="btn btn-primary w-100">Register</button>
      </form>
      {message && <p className="mt-3 text-center">{message}</p>}
    </div>
  );
}
*/
// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import MessageBox from "../components/MessageBox";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [type, setType] = useState("info");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await API.post("/auth/register", form);
      setType("success");
      setMessage(res.data.message || "Registered successfully");
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Redirect to dashboard after a short delay
      setTimeout(() => navigate("/dashboard"), 1200);
    } catch (err) {
      setType("error");
      setMessage(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div className="container py-4">
      <h4 className="mb-3 text-center">Create Account</h4>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" onChange={handleChange} className="form-control mb-2" />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} className="form-control mb-2" />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} className="form-control mb-3" />
        <button className="btn btn-primary w-100">Register</button>
      </form>
      <MessageBox type={type} message={message} />
    </div>
  );
}
