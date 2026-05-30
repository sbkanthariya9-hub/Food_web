// src/components/AdminLayout.js
import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { Link, useLocation, Outlet } from 'react-router-dom';

const AdminLayout = () => {
  const location = useLocation();

  const navItems = [
    { path: '/admin', label: 'Dashboard', icon: 'fas fa-tachometer-alt' },
    { path: '/admin/products', label: 'Products', icon: 'fas fa-utensils' },
    { path: '/admin/categories', label: 'Categories', icon: 'fas fa-list' },
    { path: '/admin/orders', label: 'Orders', icon: 'fas fa-shopping-cart' },
    { path: '/admin/users', label: 'Users', icon: 'fas fa-users' },
    { path: '/admin/contacts', label: 'Contacts', icon: 'fas fa-envelope' },
  ];

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <Container fluid className="admin-layout">
      <Row>
        {/* Sidebar */}
        <Col md={3} lg={2} className="bg-dark sidebar p-0">
          <div className="sidebar-sticky pt-3">
            <div className="sidebar-heading text-center mb-4">
              <h4 className="text-white">
                <i className="fas fa-cog me-2"></i>
                Admin Panel
              </h4>
            </div>
            <Nav className="flex-column">
              {navItems.map((item) => (
                <Nav.Link
                  key={item.path}
                  as={Link}
                  to={item.path}
                  className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
                >
                  <i className={`${item.icon} me-2`}></i>
                  {item.label}
                </Nav.Link>
              ))}
            </Nav>
          </div>
        </Col>

        {/* Main Content */}
        <Col md={9} lg={10} className="main-content1 p-4">
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
};

export default AdminLayout;