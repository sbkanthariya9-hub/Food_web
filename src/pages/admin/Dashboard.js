import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { productsAPI, ordersAPI, usersAPI, categoriesAPI } from '../../services/api';
import { Form, Modal, Button } from 'react-bootstrap';
import LoadingSpinner from '../../components/LoadingSpinner';

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    categories: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  // For Add Product/Category modals
  const [showProductModal, setShowProductModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [categories, setCategories] = useState([]);
  const [productForm, setProductForm] = useState({ name: '', category: '', description: '', price: '', image: null });
  const [categoryForm, setCategoryForm] = useState({ name: '', description: '', image: null });
  const [modalError, setModalError] = useState('');
  const [modalSuccess, setModalSuccess] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Fetch all data without limits to get proper counts
        const [usersRes, productsRes, ordersRes, categoriesRes, recentOrdersRes] = await Promise.all([
          usersAPI.getAll(),
          productsAPI.getAll(),
          ordersAPI.getAll(),
          categoriesAPI.getAll(),
          ordersAPI.getAll({ limit: 5 })
        ]);

        // Extract data based on your API response structure
        const usersData = usersRes.data.users || usersRes.data;
        const productsData = productsRes.data.products || productsRes.data;
        const ordersData = ordersRes.data.orders || ordersRes.data;
        const categoriesData = categoriesRes.data.categories || categoriesRes.data;
        const recentOrdersData = recentOrdersRes.data.orders || recentOrdersRes.data.slice(0, 5);

        setStats({
          users: Array.isArray(usersData) ? usersData.length : 0,
          products: Array.isArray(productsData) ? productsData.length : 0,
          orders: Array.isArray(ordersData) ? ordersData.length : 0,
          categories: Array.isArray(categoriesData) ? categoriesData.length : 0
        });

        setCategories(categoriesData);
        setRecentOrders(recentOrdersData);
      } catch (error) {
        console.error('Dashboard data error:', error);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  // ... rest of your component code remains the same

  if (loading) return <LoadingSpinner />;

  return (
    <Container fluid>
      <Row>
        <Col className="d-flex align-items-center justify-content-between">
          <h2 className="mb-4">Admin Dashboard</h2>
          <div>
            <Button variant="primary" className="me-2" onClick={() => setShowProductModal(true)}>
              <i className="fas fa-plus me-1"></i> Add Product
            </Button>
            <Button variant="info" onClick={() => setShowCategoryModal(true)}>
              <i className="fas fa-plus me-1"></i> Add Category
            </Button>
          </div>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      {/* Stats Cards */}
      <Row className="mb-4">
        {/* Your modals code here... */}
        
        <Col xl={3} lg={6} className="mb-3">
          <Card className="dashboard-card bg-primary text-white">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="card-title">Users</h5>
                  <h2>{stats.users}</h2>
                </div>
                <div>
                  <i className="fas fa-users fa-3x"></i>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xl={3} lg={6} className="mb-3">
          <Card className="dashboard-card bg-success text-white">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="card-title">Products</h5>
                  <h2>{stats.products}</h2>
                </div>
                <div>
                  <i className="fas fa-utensils fa-3x"></i>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xl={3} lg={6} className="mb-3">
          <Card className="dashboard-card bg-warning text-white">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="card-title">Orders</h5>
                  <h2>{stats.orders}</h2>
                </div>
                <div>
                  <i className="fas fa-shopping-cart fa-3x"></i>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xl={3} lg={6} className="mb-3">
          <Card className="dashboard-card bg-info text-white">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="card-title">Categories</h5>
                  <h2>{stats.categories}</h2>
                </div>
                <div>
                  <i className="fas fa-list fa-3x"></i>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Orders */}
      <Row>
        <Col>
          <Card>
            <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Recent Orders</h5>
              <Link to="/admin/orders" className="btn btn-light btn-sm">
                View All
              </Link>
            </Card.Header>
            <Card.Body>
              {recentOrders.length > 0 ? (
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map(order => (
                      <tr key={order._id}>
                        <td>#{order._id.slice(-6)}</td>
                        <td>{order.user?.name || 'N/A'}</td>
                        <td>${order.totalAmount}</td>
                        <td>
                          <span className={`badge status-${order.status}`}>
                            {order.status.replace('_', ' ').toUpperCase()}
                          </span>
                        </td>
                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p className="text-center">No orders found</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;