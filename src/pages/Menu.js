import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { productsAPI, categoriesAPI } from '../services/api';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Menu = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [categoriesResponse, productsResponse] = await Promise.all([
          categoriesAPI.getAll(),
          productsAPI.getAll()
        ]);
        
        setCategories(categoriesResponse.data.categories || categoriesResponse.data);
        setProducts(productsResponse.data.products || productsResponse.data);
      } catch (error) {
        setError('Failed to load menu. Please try again later.');
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = !selectedCategory || 
      (product.category && product.category.name && 
       product.category.name.toLowerCase().includes(selectedCategory.toLowerCase()));
    
    const matchesSearch = !searchTerm || 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  if (loading) return <LoadingSpinner message="Loading menu..." />;

  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <Container>
          <Row>
            <Col lg={12} className="text-center">
              <h1>Our Menu</h1>
              <p>Discover our delicious dishes</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Menu Section */}
      <section className="py-5">
        <Container>
          {error && <Alert variant="danger">{error}</Alert>}
          
          {/* Filters */}
          <Row className="mb-4">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Search Menu</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Search for dishes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Filter by Category</Form.Label>
                <Form.Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.map(category => (
                    <option key={category._id} value={category.name}>
                      {category.name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          {/* Category Navigation */}
          <Row className="mb-4">
            <Col>
              <div className="d-flex flex-wrap gap-2">
                <Button
                  variant={!selectedCategory ? "primary" : "outline-primary"}
                  onClick={() => setSelectedCategory('')}
                >
                  All
                </Button>
                {categories.map(category => (
                  <Button
                    key={category._id}
                    variant={selectedCategory === category.name ? "primary" : "outline-primary"}
                    onClick={() => setSelectedCategory(category.name)}
                  >
                    {category.name}
                  </Button>
                ))}
              </div>
            </Col>
          </Row>

          {/* Products Grid */}
          <Row>
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <Col lg={3} md={6} key={product._id} className="mb-4">
                  <ProductCard product={product} />
                </Col>
              ))
            ) : (
              <Col className="text-center py-5">
                <h4>No products found</h4>
                <p className="text-muted">Try adjusting your search or filter criteria.</p>
              </Col>
            )}
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Menu;