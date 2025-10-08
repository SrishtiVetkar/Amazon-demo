import React from 'react';
import { Card, Button } from 'react-bootstrap';
// optional per-component CSS

const Product = ({ item, addToCart }) => {
  return (
    <Card className="mb-4 product-card">
      <Card.Img variant="top" src={item.image} className="product-image"/>
      <Card.Body>
        <Card.Title>{item.name}</Card.Title>
        <Card.Text>₹{item.price}</Card.Text>
        <Button variant="success" onClick={() => addToCart(item)}>Add to Cart</Button>
      </Card.Body>
    </Card>
  );
};

export default Product;
