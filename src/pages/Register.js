import React, { useState } from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Card, Container } from 'react-bootstrap';

function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      alert('✅ Registrasi berhasil! Silakan login.');
      navigate('/login');
    } catch (err) {
      alert('❌ Registrasi gagal. Coba lagi.');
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
          <h3 className="fw-bold text-primary">Register</h3>
          <p className="text-muted mb-0">Buat akun barumu sekarang</p>
        </div>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Nama Lengkap</Form.Label>
            <Form.Control
              name="name"
              placeholder="Masukkan nama lengkap"
              value={form.name}
              onChange={handleChange}
              required
              className="shadow-sm"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Email</Form.Label>
            <Form.Control
              name="email"
              type="email"
              placeholder="Masukkan email"
              value={form.email}
              onChange={handleChange}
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
              onChange={handleChange}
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
            Daftar Sekarang
          </Button>

          <p className="text-center mt-3 text-muted">
            Sudah punya akun?{' '}
            <span
              className="text-primary fw-semibold"
              style={{ cursor: 'pointer' }}
              onClick={() => navigate('/login')}
            >
              Login di sini
            </span>
          </p>
        </Form>
      </Card>
    </Container>
  );
}

export default Register;
