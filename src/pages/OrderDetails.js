import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Alert, Button } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { ordersAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const OrderDetails = () => {
  const { id } = useParams();   
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        console.log('Fetching order with ID:', id);
        const response = await ordersAPI.getById(id);
        setOrder(response.data.order);
      } catch (error) {
        let errorMsg = 'Failed to load order details.';
        if (error.response) {
          errorMsg += `\nStatus: ${error.response.status}`;
          errorMsg += `\nMessage: ${error.response.data?.message || error.response.statusText}`;
        } else {
          errorMsg += `\n${error.message}`;
        }
        setError(errorMsg);
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) return <LoadingSpinner message="Loading order details..." />;
  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!order) return <Alert variant="warning">Order not found.</Alert>;

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h1>Order Details</h1>
              <p>Order #{order._id}</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Order Details Section */}
      <section className="py-5">
        <Container>
          <Button as={Link} to="/profile" variant="secondary" className="mb-4">
            <i className="fas fa-arrow-left me-2"></i>Back to Profile
          </Button>

          {/* Order Information */}
          <Card className="mb-4">
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">Order Information</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={6}>
                  <p><strong>Order ID:</strong> #{order._id}</p>
                  <p><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
                  <p><strong>Status:</strong> 
                    <span className={`badge status-${order.status} ms-2`}>
                      {order.status.replace('_', ' ').toUpperCase()}
                    </span>
                  </p>
                </Col>
                <Col md={6}>
                  <p><strong>Customer Name:</strong> {order.shippingAddress?.name}</p>
                  <p><strong>Email:</strong> {order.shippingAddress?.email}</p>
                  <p><strong>Phone:</strong> {order.shippingAddress?.phone}</p>
                  <p><strong>Delivery Address:</strong> {order.shippingAddress?.address}</p>
                  <p><strong>Total Amount:</strong> ${order.totalAmount}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>

          {/* Order Items */}
          <Card>
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">Order Items</h5>
            </Card.Header>
            <Card.Body>
              <Table responsive>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <div className="d-flex align-items-center">
                          <img 
                            src={`http://localhost:5000/${item.image_url}`} 
                            alt={item.name}
                            style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px' }}
                            className="me-3"
                          />
                          <div>
                            <h6 className="mb-0">{item.name}</h6>
                            {item.specialInstructions && (
                              <small className="text-muted">Notes: {item.specialInstructions}</small>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>${item.price}</td>
                      <td>{item.quantity}</td>
                      <td>${(item.price * item.quantity).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan="3" className="text-end"><strong>Total:</strong></td>
                    <td><strong>${order.totalAmount}</strong></td>
                  </tr>
                </tfoot>
              </Table>
            </Card.Body>
          </Card>
        </Container>
      </section>
    </>
  );
};

export default OrderDetails;