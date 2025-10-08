import React, { useState } from 'react';
import NavBar from './components/NavBar';
import Product from './components/Product';
import Cart from './components/Cart';
import { Container, Row, Col } from 'react-bootstrap';
import './App.css';

import phoneImg from './images/phone.jpg';
import headphonesImg from './images/headphones.jpeg';
import watchImg from './images/watch.jpg';
import shoesImg from './images/shoes.jpg';

const App = () => {
  const [cart, setCart] = useState([]);

  const products = [
    { name: 'Smartphone', price: 150000, image: phoneImg },
    { name: 'Headphones', price: 2000, image: headphonesImg },
    { name: 'Watch', price: 3000, image: watchImg },
    { name: 'Shoes', price: 2500, image: shoesImg },
  ];

  const addToCart = (item) => setCart([...cart, item]);

  return (
    <div>
      <NavBar />
      <Container>
        <h2 className="text-center my-4">Products</h2>
        <Row>
          {products.map((product, index) => (
            <Col md={3} sm={6} key={index}>
              <Product item={product} addToCart={addToCart} />
            </Col>
          ))}
        </Row>
        <Cart cartItems={cart} />
      </Container>
    </div>
  );
};

export default App;
