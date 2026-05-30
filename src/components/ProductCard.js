import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { isAuthenticated } = useAuth();
  const { addToCart, isInCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    <Card className="h-100 product-card">
      <Card.Img 
        variant="top" 
        src={`http://localhost:5000/${product.image_url}`} 
        alt={product.name}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      
      <Card.Body className="d-flex flex-column">
        <Card.Title className="h5">{product.name}</Card.Title>
        <Card.Text className="text-muted flex-grow-1">
          {product.description.length > 100 
            ? `${product.description.substring(0, 100)}...` 
            : product.description
          }
        </Card.Text>
        
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <span className="h5 text-primary mb-0">${product.price}</span>
          
          {isAuthenticated ? (
            <Button 
              variant={isInCart(product._id) ? "success" : "primary"}
              size="sm"
              onClick={handleAddToCart}
              disabled={!product.isAvailable}
            >
              <i className={`fas ${isInCart(product._id) ? 'fa-check' : 'fa-cart-plus'} me-1`}></i>
              {isInCart(product._id) ? 'Added' : 'Add to Cart'}
            </Button>
          ) : (
            <Button variant="outline-primary" size="sm" href="/login">
              <i className="fas fa-sign-in-alt me-1"></i>
              Login to Order
            </Button>
          )}
        </div>
        
        {!product.isAvailable && (
          <div className="mt-2">
            <span className="badge bg-danger">Out of Stock</span>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default ProductCard;