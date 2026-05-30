import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Row, 
  Col, 
  Card, 
  Table, 
  Alert, 
  Button, 
  Form, 
  Badge,
  ButtonGroup
} from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { ordersAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';

const AdminOrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusLoading, setStatusLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Status options with colors
  const statusOptions = [
    { value: 'pending', label: 'Pending', variant: 'warning' },
    { value: 'confirmed', label: 'Confirmed', variant: 'primary' },
    { value: 'preparing', label: 'Preparing', variant: 'info' },
    { value: 'out_for_delivery', label: 'Out for Delivery', variant: 'secondary' },
    { value: 'delivered', label: 'Delivered', variant: 'success' },
    { value: 'cancelled', label: 'Cancelled', variant: 'danger' }
  ];

  useEffect(() => {
    const fetchOrder = async () => {
      // Check if user is admin
      if (!isAuthenticated || user?.role !== 'admin') {
        setError('Access denied. Admin privileges required.');
        setLoading(false);
        setTimeout(() => navigate('/admin/login'), 2000);
        return;
      }

      if (!id) {
        setError('No order ID provided');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError('');
        const response = await ordersAPI.getById(id);
        
        if (response.data.success) {
          setOrder(response.data.order);
        } else {
          setError(response.data.message || 'Failed to load order');
        }
      } catch (error) {
        console.error('Error fetching order:', error);
        const errorMessage = error.response?.data?.message || 'Failed to load order details.';
        setError(errorMessage);
        
        // Redirect if unauthorized
        if (error.response?.status === 401 || error.response?.status === 403) {
          setTimeout(() => navigate('/admin/login'), 2000);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, isAuthenticated, user, navigate]);

  const handleStatusChange = async (newStatus) => {
    if (!order || statusLoading) return;

    try {
      setStatusLoading(true);
      setError('');
      setSuccessMessage('');

      await ordersAPI.updateStatus(id, newStatus);
      
      // Refresh the order details
      const response = await ordersAPI.getById(id);
      if (response.data.success) {
        setOrder(response.data.order);
        setSuccessMessage(`Order status updated to ${newStatus}`);
        
        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      const errorMessage = error.response?.data?.message || 'Failed to update order status.';
      setError(errorMessage);
    } finally {
      setStatusLoading(false);
    }
  };

  const getStatusVariant = (status) => {
    const statusOption = statusOptions.find(opt => opt.value === status);
    return statusOption ? statusOption.variant : 'secondary';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  const calculateItemTotal = (price, quantity) => {
    return (price || 0) * (quantity || 0);
  };

  if (loading) {
    return <LoadingSpinner message="Loading order details..." />;
  }

  if (error) {
    return (
      <Container fluid className="py-4">
        <Row>
          <Col>
            <Alert variant="danger">
              <h4>Error Loading Order</h4>
              <p>{error}</p>
            </Alert>
            <Button variant="secondary" onClick={() => navigate('/admin/orders')}>
              <i className="fas fa-arrow-left me-2"></i>Back to Orders
            </Button>
          </Col>
        </Row>
      </Container>
    );
  }

  if (!order) {
    return (
      <Container fluid className="py-4">
        <Row>
          <Col>
            <Alert variant="warning">
              <h4>Order Not Found</h4>
              <p>The order you are looking for does not exist or has been removed.</p>
            </Alert>
            <Button variant="secondary" onClick={() => navigate('/admin/orders')}>
              <i className="fas fa-arrow-left me-2"></i>Back to Orders
            </Button>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container fluid className="py-4">
      {/* Header Section */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2 className="mb-1">Order Details</h2>
              <div className="d-flex align-items-center gap-3">
                <p className="text-muted mb-0">Order #{order._id}</p>
                <Badge bg={getStatusVariant(order.status)} className="text-uppercase">
                  {order.status.replace(/_/g, ' ')}
                </Badge>
              </div>
            </div>
            <Button variant="outline-secondary" onClick={() => navigate('/admin/orders')}>
              <i className="fas fa-arrow-left me-2"></i>Back to Orders
            </Button>
          </div>
        </Col>
      </Row>

      {/* Messages */}
      {error && (
        <Row className="mb-3">
          <Col>
            <Alert variant="danger" dismissible onClose={() => setError('')}>
              {error}
            </Alert>
          </Col>
        </Row>
      )}

      {successMessage && (
        <Row className="mb-3">
          <Col>
            <Alert variant="success" dismissible onClose={() => setSuccessMessage('')}>
              {successMessage}
            </Alert>
          </Col>
        </Row>
      )}

      {/* Main Content */}
      <Row>
        {/* Order Items Section */}
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Order Items</h5>
              <Badge bg="light" text="dark">
                {order.items?.length || 0} items
              </Badge>
            </Card.Header>
            <Card.Body className="p-0">
              <Table responsive hover className="mb-0">
                <thead className="bg-light">
                  <tr>
                    <th width="50%">Product</th>
                    <th width="15%">Price</th>
                    <th width="15%">Quantity</th>
                    <th width="20%">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items && order.items.length > 0 ? (
                    order.items.map((item, index) => (
                      <tr key={index}>
                        <td>
                          <div className="d-flex align-items-center">
                            <img 
                              src={`http://localhost:5000/${item.image_url || 'uploads/default.png'}`} 
                              alt={item.name}
                              style={{ 
                                width: '60px', 
                                height: '60px', 
                                objectFit: 'cover',
                                borderRadius: '8px'
                              }}
                              className="me-3"
                              onError={(e) => {
                                e.target.src = 'http://localhost:5000/uploads/default.png';
                              }}
                            />
                            <div>
                              <h6 className="mb-1">{item.name}</h6>
                              {item.specialInstructions && (
                                <small className="text-muted d-block">
                                  <strong>Notes:</strong> {item.specialInstructions}
                                </small>
                              )}
                              {item.category && (
                                <small className="text-muted">
                                  Category: {item.category}
                                </small>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="align-middle">
                          {formatCurrency(item.price)}
                        </td>
                        <td className="align-middle">
                          <Badge bg="secondary" className="fs-6">
                            {item.quantity || 0}
                          </Badge>
                        </td>
                        <td className="align-middle fw-bold">
                          {formatCurrency(calculateItemTotal(item.price, item.quantity))}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center py-4 text-muted">
                        No items found in this order.
                      </td>
                    </tr>
                  )}
                </tbody>
                <tfoot className="bg-light">
                  <tr>
                    <td colSpan="3" className="text-end fw-bold">Total Amount:</td>
                    <td className="fw-bold fs-5 text-primary">
                      {formatCurrency(order.totalAmount)}
                    </td>
                  </tr>
                </tfoot>
              </Table>
            </Card.Body>
          </Card>
        </Col>

        {/* Sidebar Information */}
        <Col lg={4}>
          {/* Order Status Control */}
          <Card className="mb-4">
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">Order Status</h5>
            </Card.Header>
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label><strong>Current Status:</strong></Form.Label>
                <Form.Select 
                  value={order.status} 
                  onChange={(e) => handleStatusChange(e.target.value)}
                  disabled={statusLoading}
                >
                  {statusOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              
              <div className="small text-muted">
                <p className="mb-1"><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                {order.updatedAt && order.updatedAt !== order.createdAt && (
                  <p className="mb-1"><strong>Last Updated:</strong> {new Date(order.updatedAt).toLocaleString()}</p>
                )}
                {order.deliveredAt && (
                  <p className="mb-1"><strong>Delivered At:</strong> {new Date(order.deliveredAt).toLocaleString()}</p>
                )}
                {order.cancelledAt && (
                  <p className="mb-1"><strong>Cancelled At:</strong> {new Date(order.cancelledAt).toLocaleString()}</p>
                )}
              </div>
            </Card.Body>
          </Card>

          {/* Customer Information */}
          <Card className="mb-4">
            <Card.Header className="bg-info text-white">
              <h5 className="mb-0">Customer Information</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-2">
                <strong>Name:</strong> {order.shippingAddress?.name || 'N/A'}
              </div>
              <div className="mb-2">
                <strong>Email:</strong> {order.shippingAddress?.email || 'N/A'}
              </div>
              <div className="mb-2">
                <strong>Phone:</strong> {order.shippingAddress?.phone || 'N/A'}
              </div>
              <div className="mb-2">
                <strong>Address:</strong> 
                <div className="small text-muted mt-1">
                  {order.shippingAddress?.address || 'N/A'}
                  <br />
                  {order.shippingAddress?.city && `${order.shippingAddress.city}, `}
                  {order.shippingAddress?.state && `${order.shippingAddress.state}`}
                  {order.shippingAddress?.zipCode && `, ${order.shippingAddress.zipCode}`}
                  {order.shippingAddress?.country && <br />}{order.shippingAddress?.country}
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Quick Actions */}
          <Card>
            <Card.Header className="bg-secondary text-white">
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <ButtonGroup vertical className="w-100">
                <Button 
                  variant="outline-primary" 
                  className="mb-2 text-start"
                  onClick={() => window.print()}
                >
                  <i className="fas fa-print me-2"></i>Print Order
                </Button>
                <Button 
                  variant="outline-info" 
                  className="mb-2 text-start"
                  onClick={() => navigator.clipboard.writeText(order._id)}
                >
                  <i className="fas fa-copy me-2"></i>Copy Order ID
                </Button>
                
              </ButtonGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminOrderDetails;