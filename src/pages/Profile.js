import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Table, Alert } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { ordersAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    zipCode: user?.address?.zipCode || ''
  });

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await ordersAPI.getMyOrders();
        setOrders(response.data.orders || response.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchOrders();
    }
  }, [user]);

  const handleProfileChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    setMessage({ type: '', text: '' });

    // Combine address fields into an address object
    const { name, phone, address, city, state, zipCode } = profileData;
    const updatedProfile = {
      name,
      phone,
      address: {
        street: address,
        city,
        state,
        zipCode
      }
    };

    try {
      const result = await updateProfile(updatedProfile);
      if (result.success) {
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
      } else {
        setMessage({ type: 'danger', text: result.message });
      }
    } catch (error) {
      setMessage({ type: 'danger', text: 'Failed to update profile.' });
    } finally {
      setProfileLoading(false);
    }
  };

  if (!user) return <LoadingSpinner />;

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h1>My Profile</h1>
              <p>Manage your account and view order history</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Profile Section */}
      <section className="py-5">
        <Container>
          <Row>
            <Col lg={4}>
              <Card className="mb-4">
                <Card.Header className="bg-primary text-white">
                  <h5 className="mb-0">Account Information</h5>
                </Card.Header>
                <Card.Body className="text-center">
                  <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fas fa-user text-white fa-2x"></i>
                  </div>
                  <h4>{user.name}</h4>
                  <p className="text-muted">{user.email}</p>
                  <p className="text-muted">{user.phone}</p>
                  
                  <div className="list-group">
                    <a href="#profile" className="list-group-item list-group-item-action active">
                      <i className="fas fa-user me-2"></i>Profile Information
                    </a>
                    <a href="#orders" className="list-group-item list-group-item-action">
                      <i className="fas fa-shopping-bag me-2"></i>Order History
                    </a>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            
            <Col lg={8}>
              {/* Profile Update Form */}
              <Card className="mb-4" id="profile">
                <Card.Header className="bg-primary text-white">
                  <h5 className="mb-0">Update Profile</h5>
                </Card.Header>
                <Card.Body>
                  {message.text && (
                    <Alert variant={message.type}>{message.text}</Alert>
                  )}
                  
                  <Form onSubmit={handleProfileSubmit}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Full Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            value={profileData.name}
                            onChange={handleProfileChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Phone Number</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            value={profileData.phone}
                            onChange={handleProfileChange}
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                    
                    <Form.Group className="mb-3">
                      <Form.Label>Address</Form.Label>
                      <Form.Control
                        type="text"
                        name="address"
                        value={profileData.address}
                        onChange={handleProfileChange}
                        placeholder="Street address"
                      />
                    </Form.Group>
                    
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>City</Form.Label>
                          <Form.Control
                            type="text"
                            name="city"
                            value={profileData.city}
                            onChange={handleProfileChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={3}>
                        <Form.Group className="mb-3">
                          <Form.Label>State</Form.Label>
                          <Form.Control
                            type="text"
                            name="state"
                            value={profileData.state}
                            onChange={handleProfileChange}
                          />
                        </Form.Group>
                      </Col>
                      <Col md={3}>
                        <Form.Group className="mb-3">
                          <Form.Label>ZIP Code</Form.Label>
                          <Form.Control
                            type="text"
                            name="zipCode"
                            value={profileData.zipCode}
                            onChange={handleProfileChange}
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                    
                    <Button 
                      type="submit" 
                      variant="primary"
                      disabled={profileLoading}
                    >
                      {profileLoading ? 'Updating...' : 'Update Profile'}
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
              
              {/* Order History */}
              { <Card id="orders">
                <Card.Header className="bg-primary text-white">
                  <h5 className="mb-0">Order History</h5>
                </Card.Header>
                <Card.Body>
                  {loading ? (
                    <LoadingSpinner message="Loading orders..." />
                  ) : orders.length > 0 ? (
                    <Table responsive>
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Date</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map(order => (
                          <tr key={order._id}>
                            <td>#{order._id.slice(-6)}</td>
                            <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                            <td>${order.totalAmount}</td>
                            <td>
                              <span className={`badge status-${order.status}`}>
                                {order.status.replace('_', ' ').toUpperCase()}
                              </span>
                            </td>
                            <td>
                              <Button 
                                variant="outline-primary" 
                                size="sm"
                                onClick={() => window.location.href = `/orders/${order._id}`}
                              >
                                View Details
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  ) : (
                    <p className="text-center">You haven't placed any orders yet.</p>
                  )}
                </Card.Body>
              </Card> }
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Profile;