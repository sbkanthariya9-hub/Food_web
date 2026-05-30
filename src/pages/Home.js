import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { categoriesAPI, productsAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [categoriesResponse, productsResponse] = await Promise.all([
          categoriesAPI.getAll(),
          productsAPI.getAll({ limit: 8 })
        ]);
        
  const categoriesData = Array.isArray(categoriesResponse.data) ? categoriesResponse.data : (categoriesResponse.data.categories || []);
  setCategories(categoriesData.slice(0, 4));
        setFeaturedProducts(productsResponse.data.products || productsResponse.data);
      } catch (error) {
        setError('Failed to load data. Please try again later.');
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto">
              <div className="hero-content">
                <h1>Delicious Food Delivered to Your Door</h1>
                <p className="lead">
                  Order from your favorite local restaurants with just a few clicks. 
                  Fresh, hot, and ready when you are.
                </p>
                <Button as={Link} to="/menu" variant="primary" size="lg">
                  Order Now <i className="fas fa-arrow-right ms-2"></i>
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Featured Categories */}
      <section className="py-5">
        <Container>
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h2>Popular Categories</h2>
              <p className="text-muted">Explore our delicious food categories</p>
            </Col>
          </Row>
          
          {error && <Alert variant="danger">{error}</Alert>}
          
          <Row>
            {categories.map(category => (
              <Col lg={3} md={6} key={category._id} className="mb-4">
                <Card className="h-100 text-center category-card">
                  <Card.Img 
                    variant="top" 
                    src={`http://localhost:5000/${category.image_url}`}
                    alt={category.name}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <Card.Body>
                    <Card.Title>{category.name}</Card.Title>
                    <Card.Text className="text-muted">
                      {category.description}
                    </Card.Text>
                    <Button 
                      as={Link} 
                      to={`/menu?category=${category.name}`}
                      variant="outline-primary"
                    >
                      View All
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Featured Products */}
      <section className="py-5 bg-light">
        <Container>
          <Row>
            <Col lg={12} className="text-center mb-5">
              <h2>Featured Dishes</h2>
              <p className="text-muted">Try our most popular dishes</p>
            </Col>
          </Row>
          
          <Row>
            {featuredProducts.map(product => (
              <Col lg={3} md={6} key={product._id} className="mb-4">
                <ProductCard product={product} />
              </Col>
            ))}
          </Row>
          
          <Row>
            <Col className="text-center mt-4">
              <Button as={Link} to="/menu" variant="primary" size="lg">
                View Full Menu
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <Row>
            <Col lg={4} className="text-center mb-4">
              <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                   style={{ width: '80px', height: '80px' }}>
                <i className="fas fa-shipping-fast text-white fa-2x"></i>
              </div>
              <h4>Fast Delivery</h4>
              <p className="text-muted">Get your food delivered hot and fresh within 30 minutes</p>
            </Col>
            
            <Col lg={4} className="text-center mb-4">
              <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                   style={{ width: '80px', height: '80px' }}>
                <i className="fas fa-utensils text-white fa-2x"></i>
              </div>
              <h4>Fresh Ingredients</h4>
              <p className="text-muted">We use only the freshest ingredients in all our dishes</p>
            </Col>
            
            <Col lg={4} className="text-center mb-4">
              <div className="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                   style={{ width: '80px', height: '80px' }}>
                <i className="fas fa-headset text-white fa-2x"></i>
              </div>
              <h4>24/7 Support</h4>
              <p className="text-muted">Our customer support team is always here to help you</p>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Home;