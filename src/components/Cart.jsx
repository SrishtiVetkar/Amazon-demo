import React from 'react';
import { ListGroup } from 'react-bootstrap';

const Cart = ({ cartItems }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="my-4">
      <h3>Cart Items</h3>
      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <ListGroup>
          {cartItems.map((item, index) => (
            <ListGroup.Item key={index}>
              {item.name} - ₹{item.price}
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}
      <h5>Total: ₹{total}</h5>
    </div>
  );
};

export default Cart;
