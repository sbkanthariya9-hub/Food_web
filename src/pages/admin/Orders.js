import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Form, Alert } from 'react-bootstrap';
import { ordersAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom'; // Add this import

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate(); // Add this hook

  useEffect(() => {
    fetchOrders();
  }, [filter]);

  const fetchOrders = async () => {
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const response = await ordersAPI.getAll(params);
      setOrders(response.data.orders || response.data);
      setStats(response.data.stats || {});
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await ordersAPI.updateStatus(orderId, newStatus);
      fetchOrders(); // Refresh orders
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  // Add this function to handle view details
const handleViewDetails = (orderId) => {
  navigate(`/admin/orders/${orderId}`);
};

  if (loading) return <LoadingSpinner />;

  return (
    <Container fluid>
      <Row>
        <Col>
          <h2 className="mb-4">Manage Orders</h2>
        </Col>
      </Row>

      {/* Stats */}
      <Row className="mb-4">
        <Col lg={2} md={4} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h3>{stats.total || 0}</h3>
              <p className="text-muted mb-0">Total Orders</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={2} md={4} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h3>{stats.pending || 0}</h3>
              <p className="text-muted mb-0">Pending</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={2} md={4} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h3>{stats.confirmed || 0}</h3>
              <p className="text-muted mb-0">Confirmed</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={2} md={4} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h3>{stats.delivered || 0}</h3>
              <p className="text-muted mb-0">Delivered</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={2} md={4} className="mb-3">
          <Card className="text-center">
            <Card.Body>
              <h3>{stats.cancelled || 0}</h3>
              <p className="text-muted mb-0">Cancelled</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Filter */}
      <Row className="mb-4">
        <Col md={3}>
          <Form.Group>
            <Form.Label>Filter by Status</Form.Label>
            <Form.Select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All Orders</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="preparing">Preparing</option>
              <option value="out_for_delivery">Out for Delivery</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      {/* Orders Table */}
      <Row>
        <Col>
          <Card>
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">All Orders</h5>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order._id}>
                      <td>#{order._id.slice(-6)}</td>
                      <td>{order.user?.name}</td>
                      <td>${order.totalAmount}</td>
                      <td>
                        <Form.Select 
                          value={order.status} 
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          size="sm"
                          style={{ width: 'auto' }}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="preparing">Preparing</option>
                          <option value="out_for_delivery">Out for Delivery</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </Form.Select>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td>
                        {/* Updated button with onClick handler */}
                       <Button 
  variant="info" 
  size="sm"
  onClick={() => handleViewDetails(order._id)}
>
  <i className="fas fa-eye me-1"></i>
  View Details
</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Orders;