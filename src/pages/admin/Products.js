// src/pages/admin/Products.js
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Form, Modal, Alert, Badge, InputGroup } from 'react-bootstrap';
import { productsAPI, categoriesAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    isAvailable: true,
    preparationTime: 15,
    spicyLevel: 0,
    ingredients: '',
    tags: ''
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [productsResponse, categoriesResponse] = await Promise.all([
        productsAPI.getAll(),
        categoriesAPI.getAll()
      ]);
      setProducts(productsResponse.data.products || productsResponse.data);
      setCategories(categoriesResponse.data.categories || categoriesResponse.data);
    } catch (error) {
      setError('Failed to load data.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      isAvailable: true,
      preparationTime: 15,
      spicyLevel: 0,
      ingredients: '',
      tags: ''
    });
    setImage(null);
    setImagePreview('');
    setEditingProduct(null);
  };

  const handleShowModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category?._id || product.category,
        isAvailable: product.isAvailable,
        preparationTime: product.preparationTime || 15,
        spicyLevel: product.spicyLevel || 0,
        ingredients: product.ingredients?.join(', ') || '',
        tags: product.tags?.join(', ') || ''
      });
      setImagePreview(product.image_url ? `http://localhost:5000/${product.image_url}` : '');
    } else {
      resetForm();
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setTimeout(resetForm, 300);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const submitData = new FormData();
      
      // Append all form data
      submitData.append('name', formData.name);
      submitData.append('description', formData.description);
      submitData.append('price', formData.price);
      submitData.append('category', formData.category);
      submitData.append('isAvailable', formData.isAvailable);
      submitData.append('preparationTime', formData.preparationTime);
      submitData.append('spicyLevel', formData.spicyLevel);
      
      if (formData.ingredients) {
        const ingredientsArray = formData.ingredients.split(',').map(item => item.trim()).filter(item => item);
        submitData.append('ingredients', JSON.stringify(ingredientsArray));
      }
      
      if (formData.tags) {
        const tagsArray = formData.tags.split(',').map(item => item.trim()).filter(item => item);
        submitData.append('tags', JSON.stringify(tagsArray));
      }

      if (image) {
        submitData.append('productImage', image);
      }

      if (editingProduct) {
        await productsAPI.update(editingProduct._id, submitData);
        setSuccess('Product updated successfully.');
      } else {
        await productsAPI.create(submitData);
        setSuccess('Product created successfully.');
      }

      fetchData();
      handleCloseModal();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to save product.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productsAPI.delete(id);
        setSuccess('Product deleted successfully.');
        fetchData();
      } catch (error) {
        setError(error.response?.data?.message || 'Failed to delete product.');
      }
    }
  };

  const toggleAvailability = async (product) => {
    try {
      const formData = new FormData();
      formData.append('isAvailable', !product.isAvailable);
      
      await productsAPI.update(product._id, formData);
      setSuccess(`Product ${!product.isAvailable ? 'activated' : 'deactivated'} successfully.`);
      fetchData();
    } catch (error) {
      setError('Failed to update product availability.');
    }
  };

  // Filter products based on search term
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (product.category?.name && product.category.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) return <LoadingSpinner />;

  return (
    <Container fluid>
      <Row>
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2>Manage Products</h2>
              <p className="text-muted mb-0">Add, edit, and manage your products</p>
            </div>
            <Button variant="primary" onClick={() => handleShowModal()}>
              <i className="fas fa-plus me-2"></i>Add Product
            </Button>
          </div>
        </Col>
      </Row>

      {error && <Alert variant="danger" onClose={() => setError('')} dismissible>{error}</Alert>}
      {success && <Alert variant="success" onClose={() => setSuccess('')} dismissible>{success}</Alert>}

      {/* Search Bar */}
      <Row className="mb-4">
        <Col md={6}>
          <InputGroup>
            <InputGroup.Text>
              <i className="fas fa-search"></i>
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search products by name, description, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>
        </Col>
        <Col md={6} className="text-end">
          <Badge bg="light" text="dark" className="me-2">
            Total: {products.length}
          </Badge>
          <Badge bg="success" className="me-2">
            Active: {products.filter(p => p.isAvailable).length}
          </Badge>
          <Badge bg="secondary">
            Inactive: {products.filter(p => !p.isAvailable).length}
          </Badge>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Products List</h5>
              <small>
                Showing {filteredProducts.length} of {products.length} products
              </small>
            </Card.Header>
            <Card.Body>
              {filteredProducts.length > 0 ? (
                <Table responsive hover>
                  <thead className="table-light">
                    <tr>
                      <th>Image</th>
                      <th>Product Details</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Prep Time</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map(product => (
                      <tr key={product._id}>
                        <td>
                          <img 
                            src={`http://localhost:5000/${product.image_url}`} 
                            alt={product.name}
                            className="product-thumbnail"
                          />
                        </td>
                        <td>
                          <div>
                            <strong className="d-block">{product.name}</strong>
                            <small className="text-muted">
                              {product.description.length > 60 
                                ? `${product.description.substring(0, 60)}...` 
                                : product.description
                              }
                            </small>
                          </div>
                        </td>
                        <td>
                          <Badge bg="info">
                            {product.category?.name || 'Uncategorized'}
                          </Badge>
                        </td>
                        <td>
                          <strong>${parseFloat(product.price).toFixed(2)}</strong>
                        </td>
                        <td>
                          <Badge bg={product.isAvailable ? 'success' : 'secondary'}>
                            {product.isAvailable ? 'Available' : 'Unavailable'}
                          </Badge>
                        </td>
                        <td>{product.preparationTime || 15} min</td>
                        <td>
                          <div className="d-flex gap-1">
                            <Button 
                              variant="outline-primary" 
                              size="sm" 
                              onClick={() => handleShowModal(product)}
                              title="Edit Product"
                            >
                              <i className="fas fa-edit"></i>
                            </Button>
                            <Button 
                              variant={product.isAvailable ? 'outline-warning' : 'outline-success'} 
                              size="sm"
                              onClick={() => toggleAvailability(product)}
                              title={product.isAvailable ? 'Deactivate' : 'Activate'}
                            >
                              <i className={`fas ${product.isAvailable ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                            </Button>
                            <Button 
                              variant="outline-danger" 
                              size="sm" 
                              onClick={() => handleDelete(product._id)}
                              title="Delete Product"
                            >
                              <i className="fas fa-trash"></i>
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center py-5">
                  <i className="fas fa-utensils fa-3x text-muted mb-3"></i>
                  <h5>No products found</h5>
                  <p className="text-muted">
                    {searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first product'}
                  </p>
                  <Button variant="primary" onClick={() => handleShowModal()}>
                    <i className="fas fa-plus me-2"></i>
                    Add New Product
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Product Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            <i className={`fas ${editingProduct ? 'fa-edit' : 'fa-plus'} me-2`}></i>
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Product Name *</Form.Label>
                  <Form.Control 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter product name" 
                    required 
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Category *</Form.Label>
                  <Form.Select 
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map(category => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Description *</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={3} 
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Enter product description" 
                required 
              />
            </Form.Group>

            <Row>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Price ($) *</Form.Label>
                  <Form.Control 
                    type="number" 
                    step="0.01" 
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    placeholder="0.00" 
                    required 
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Preparation Time (min)</Form.Label>
                  <Form.Control 
                    type="number" 
                    min="1"
                    value={formData.preparationTime}
                    onChange={(e) => setFormData({...formData, preparationTime: e.target.value})}
                    placeholder="15" 
                  />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group className="mb-3">
                  <Form.Label>Spicy Level (0-5)</Form.Label>
                  <Form.Control 
                    type="number" 
                    min="0" 
                    max="5"
                    value={formData.spicyLevel}
                    onChange={(e) => setFormData({...formData, spicyLevel: e.target.value})}
                    placeholder="0" 
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Ingredients</Form.Label>
                  <Form.Control 
                    type="text" 
                    value={formData.ingredients}
                    onChange={(e) => setFormData({...formData, ingredients: e.target.value})}
                    placeholder="Enter ingredients separated by commas" 
                  />
                  <Form.Text className="text-muted">
                    Separate multiple ingredients with commas
                  </Form.Text>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Tags</Form.Label>
                  <Form.Control 
                    type="text" 
                    value={formData.tags}
                    onChange={(e) => setFormData({...formData, tags: e.target.value})}
                    placeholder="Enter tags separated by commas" 
                  />
                  <Form.Text className="text-muted">
                    Separate multiple tags with commas (e.g., vegan, spicy, popular)
                  </Form.Text>
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Product Image</Form.Label>
              <Form.Control 
                type="file" 
                onChange={handleImageChange}
                accept="image/*"
              />
              {(imagePreview || editingProduct?.image_url) && (
                <div className="mt-2">
                  <img 
                    src={imagePreview || `http://localhost:5000/${editingProduct.image_url}`} 
                    alt="Preview" 
                    className="image-preview"
                  />
                </div>
              )}
            </Form.Group>

            <Form.Check 
              type="switch"
              id="availability-switch"
              label="Product Available for ordering"
              checked={formData.isAvailable}
              onChange={(e) => setFormData({...formData, isAvailable: e.target.checked})}
              className="mb-3"
            />
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              <i className="fas fa-times me-2"></i>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              <i className={`fas ${editingProduct ? 'fa-save' : 'fa-plus'} me-2`}></i>
              {editingProduct ? 'Update Product' : 'Add Product'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

export default Products;