import React from 'react';
import { Navbar, Nav, Container, Dropdown, Badge } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const NavigationBar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { getCartItemsCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Navbar bg="white" expand="lg" fixed="top" className="navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand">
          <i className="fas fa-utensils me-2"></i>
          TasteCorner
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/menu">Menu</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>
          
          <Nav>
            <Nav.Link as={Link} to="/cart" className="position-relative me-3">
              <i className="fas fa-shopping-cart fa-lg"></i>
              {getCartItemsCount() > 0 && (
                <Badge bg="primary" className="cart-count">
                  {getCartItemsCount()}
                </Badge>
              )}
            </Nav.Link>
            
            {isAuthenticated ? (
              <Dropdown align="end">
                <Dropdown.Toggle variant="outline-primary" id="dropdown-basic">
                  <i className="fas fa-user me-2"></i>
                  {user?.name}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  {isAdmin && (
                    <>
                      <Dropdown.Item as={Link} to="/admin">
                        <i className="fas fa-tachometer-alt me-2"></i>
                        Admin Dashboard
                      </Dropdown.Item>
                      <Dropdown.Divider />
                    </>
                  )}
                  <Dropdown.Item as={Link} to="/profile">
                    <i className="fas fa-user me-2"></i>
                    Profile
                  </Dropdown.Item>
                  {/* <Dropdown.Item as={Link} to="/orders">
                    <i className="fas fa-shopping-bag me-2"></i>
                    My Orders
                  </Dropdown.Item>
                  <Dropdown.Divider /> */}
                  <Dropdown.Item onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt me-2"></i>
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <div className="d-flex">
                <Nav.Link as={Link} to="/login" className="me-2">
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/register" className="btn btn-primary text-white">
                  Register
                </Nav.Link>
              </div>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;