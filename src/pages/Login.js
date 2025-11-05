import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Container } from 'react-bootstrap';

function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      alert('✅ Login berhasil!');
      navigate('/dashboard');
    } catch {
      alert('❌ Email atau password salah!');
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <Card
        className="shadow-lg border-0 rounded-4 p-4"
        style={{
          width: '400px',
          background: 'white',
          transition: 'transform 0.3s ease',
        }}
      >
        <div className="text-center mb-3">
          <h3 className="fw-bold text-primary">Login</h3>
          <p className="text-muted mb-0">Masuk ke akunmu</p>
        </div>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Email</Form.Label>
            <Form.Control
              name="email"
              type="email"
              placeholder="Masukkan email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              className="shadow-sm"
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className="fw-semibold">Password</Form.Label>
            <Form.Control
              name="password"
              type="password"
              placeholder="Masukkan password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
              className="shadow-sm"
            />
          </Form.Group>

          <Button
            type="submit"
            className="w-100 fw-semibold"
            variant="primary"
            style={{ transition: '0.3s' }}
          >
            Masuk
          </Button>

          <p className="text-center mt-3 text-muted">
            Belum punya akun?{' '}
            <span
              className="text-primary fw-semibold"
              style={{ cursor: 'pointer' }}
              onClick={() => navigate('/register')}
            >
              Daftar di sini
            </span>
          </p>
        </Form>
      </Card>
    </Container>
  );
}

export default Login;
