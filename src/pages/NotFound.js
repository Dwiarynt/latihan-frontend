import React from 'react';
import { Button, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';

function NotFound() {
  const navigate = useNavigate();

  return (
    <Container
      fluid
      className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light"
    >
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="display-3 fw-bold text-primary mb-3">404</h1>
        <h4 className="fw-semibold text-dark mb-2">Halaman Tidak Ditemukan</h4>
        <p className="text-muted mb-4">
          Sepertinya kamu kehilangan arah. Halaman yang kamu cari tidak tersedia.
        </p>

        <Button
          variant="primary"
          className="px-4 py-2 rounded-3 fw-semibold shadow-sm"
          onClick={() => navigate('/dashboard')}
        >
          Kembali ke Dashboard
        </Button>
      </motion.div>
    </Container>
  );
}

export default NotFound;
