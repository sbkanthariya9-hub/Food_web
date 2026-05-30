import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const About = () => {
  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h1>About TasteCorner</h1>
              <p>Learn more about our story and mission</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* About Section */}
      <section className="py-5">
        <Container>
          <Row>
            <Col lg={6}>
              <h2 className="mb-4">Our Story</h2>
              <p>
                TasteCorner was founded in 2023 with a simple mission: to deliver delicious food 
                from the best local restaurants right to your doorstep. We believe that everyone 
                should have access to great food, no matter how busy their schedule.
              </p>
              <p>
                What started as a small operation with just a handful of restaurant partners has 
                grown into a comprehensive food delivery service serving the entire community. 
                Our team is passionate about food and technology, and we're constantly working 
                to improve our service.
              </p>
              <p>
                We carefully select our restaurant partners to ensure they meet our high standards 
                for quality, hygiene, and customer service. Each dish is prepared with fresh 
                ingredients and delivered with care.
              </p>
            </Col>
            <Col lg={6}>
              <img 
                src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Our Restaurant" 
                className="img-fluid rounded shadow"
              />
            </Col>
          </Row>
          
          {/* Features */}
          <Row className="mt-5">
            <Col lg={4} className="text-center mb-4">
              <Card className="border-0 h-100">
                <Card.Body>
                  <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fas fa-heart text-white fa-2x"></i>
                  </div>
                  <h4>Quality Food</h4>
                  <p>We work with the best restaurants to ensure you get high-quality meals every time.</p>
                </Card.Body>
              </Card>
            </Col>
            
            <Col lg={4} className="text-center mb-4">
              <Card className="border-0 h-100">
                <Card.Body>
                  <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fas fa-truck text-white fa-2x"></i>
                  </div>
                  <h4>Fast Delivery</h4>
                  <p>Our delivery team ensures your food arrives hot and fresh, right on time.</p>
                </Card.Body>
              </Card>
            </Col>
            
            <Col lg={4} className="text-center mb-4">
              <Card className="border-0 h-100">
                <Card.Body>
                  <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fas fa-headset text-white fa-2x"></i>
                  </div>
                  <h4>24/7 Support</h4>
                  <p>Our customer service team is always available to help with any issues.</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default About;