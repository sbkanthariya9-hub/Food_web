import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer>
      <Container>
        <Row>
          <Col lg={4} className="mb-4">
            <h4>TasteCorner</h4>
            <p>Delivering delicious food to your doorstep since 2023. Experience the best culinary delights with just a few clicks.</p>
            <div className="d-flex">
              <a href="#" className="me-3 text-white">
                <i className="fab fa-facebook-f fa-lg"></i>
              </a>
              <a href="#" className="me-3 text-white">
                <i className="fab fa-twitter fa-lg"></i>
              </a>
              <a href="#" className="me-3 text-white">
                <i className="fab fa-instagram fa-lg"></i>
              </a>
            </div>
          </Col>
          
          <Col lg={2} className="mb-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </Col>
          
          <Col lg={3} className="mb-4">
            <h5>Contact Info</h5>
            <ul className="list-unstyled">
              <li><i className="fas fa-map-marker-alt me-2"></i> Sutex, Surat, India</li>
              <li><i className="fas fa-phone me-2"></i> (123) 456-7890</li>
              <li><i className="fas fa-envelope me-2"></i> info@tastecorner.com</li>
              <li><i className="fas fa-clock me-2"></i> Open 24/7</li>
            </ul>
          </Col>
          
          <Col lg={3} className="mb-4">
            <h5>Newsletter</h5>
            <p>Subscribe for special offers and updates</p>
            <div className="input-group">
              <input 
                type="email" 
                className="form-control" 
                placeholder="Your email address"
              />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </Col>
        </Row>
        
        <hr className="bg-light my-4" />
        
        <Row>
          <Col className="text-center">
            <p>&copy; 2023 TasteCorner. All rights reserved. | Designed with ❤️ for food lovers</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;