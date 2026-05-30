import React from 'react';
import { Container, Row, Col, Card, Button, Table, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <>
        <section className="page-header">
          <Container>
            <Row>
              <Col lg={12} className="text-center">
                <h1>Shopping Cart</h1>
                <p>Review your order</p>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="py-5">
          <Container>
            <Alert variant="info" className="text-center">
              <h5>Your cart is empty</h5>
              <p>Browse our <Link to="/menu">menu</Link> to add items to your cart.</p>
            </Alert>
          </Container>
        </section>
      </>
    );
  }

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h1>Shopping Cart</h1>
              <p>Review your order</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Cart Section */}
      <section className="py-5">
        <Container>
          <Row>
            <Col lg={8}>
              <Card>
                <Card.Header className="bg-primary text-white">
                  <h5 className="mb-0">Cart Items</h5>
                </Card.Header>
                <Card.Body>
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map(item => (
                        <tr key={item._id}>
                          <td>
                            <div className="d-flex align-items-center">
                              <img 
                                src={`http://localhost:5000/${item.image_url}`} 
                                alt={item.name}
                                style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '5px' }}
                                className="me-3"
                              />
                              <div>
                                <h6 className="mb-0">{item.name}</h6>
                                <small className="text-muted">
                                  {item.description.length > 50 
                                    ? `${item.description.substring(0, 50)}...` 
                                    : item.description
                                  }
                                </small>
                              </div>
                            </div>
                          </td>
                          <td>${item.price}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <Button
                                variant="outline-secondary"
                                size="sm"
                                onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                              >
                                -
                              </Button>
                              <span className="mx-3">{item.quantity}</span>
                              <Button
                                variant="outline-secondary"
                                size="sm"
                                onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                              >
                                +
                              </Button>
                            </div>
                          </td>
                          <td>${(item.price * item.quantity).toFixed(2)}</td>
                          <td>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => removeFromCart(item._id)}
                            >
                              <i className="fas fa-trash"></i>
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                  
                  <div className="d-flex justify-content-between mt-3">
                    <Button as={Link} to="/menu" variant="outline-primary">
                      Continue Shopping
                    </Button>
                    <Button variant="outline-danger" onClick={clearCart}>
                      Clear Cart
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            
            <Col lg={4}>
              <Card>
                <Card.Header className="bg-primary text-white">
                  <h5 className="mb-0">Order Summary</h5>
                </Card.Header>
                <Card.Body>
                  {cartItems.map(item => (
                    <div key={item._id} className="d-flex justify-content-between mb-2">
                      <div>
                        <span>{item.name} x{item.quantity}</span>
                      </div>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  
                  <hr />
                  
                  <div className="d-flex justify-content-between mb-3">
                    <strong>Subtotal</strong>
                    <strong>${getCartTotal().toFixed(2)}</strong>
                  </div>
                  
                  <div className="d-flex justify-content-between mb-3">
                    <span>Delivery Fee</span>
                    <span>$2.99</span>
                  </div>
                  
                  <hr />
                  
                  <div className="d-flex justify-content-between mb-3">
                    <strong>Total</strong>
                    <strong>${(getCartTotal() + 2.99).toFixed(2)}</strong>
                  </div>
                  
                  <Button 
                    variant="primary" 
                    className="w-100" 
                    onClick={handleCheckout}
                  >
                    Proceed to Checkout
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Cart;