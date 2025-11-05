import React from 'react';
import { Navbar, Container, Button, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function AppNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Navbar
      bg="dark"
      variant="dark"
      expand="lg"
      className="shadow-sm sticky-top"
      style={{ backdropFilter: 'blur(10px)' }}
    >
      <Container>
        <Navbar.Brand
          className="fw-bold text-light"
          style={{ letterSpacing: '1px', cursor: 'pointer' }}
          onClick={() => navigate('/dashboard')}
        >
           Latihan Frontend
        </Navbar.Brand>
        <Nav className="ms-auto">
          <Button
            variant="outline-light"
            onClick={handleLogout}
            className="px-3 py-1 fw-semibold"
          >
            Logout
          </Button>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;
