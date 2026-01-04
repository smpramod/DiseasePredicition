import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from "../api";
import { Form, Button, Container } from 'react-bootstrap';

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(`/reset-password/${token}`, { password });
      setMessage(res.data.message);
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setMessage(err.response?.data?.error || 'Reset failed');
    }
  };

  return (
    <Container className="container">
      <h2 className="text-center mb-4">Reset Password</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Control
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Form.Group>
        <Button type="submit" className="w-100 btn btn-info">
          Reset Password
        </Button>
        <div className="text-center mt-3">
          <Link to="/">Back to Login</Link>
        </div>
        {message && <p className="text-center mt-3 text-danger">{message}</p>}
      </Form>
    </Container>
  );
}
