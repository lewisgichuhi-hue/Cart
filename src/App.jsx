import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AddToCartButton from './components/AddToCartButton';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/products") // Adjust port if needed
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const handleAddToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div className="App">
      <Header />
      
      <main style={{ padding: '20px' }}>
        <h2>Our Products</h2>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {products.map(product => (
            <div key={product.id} className="product-card" style={{ border: '1px solid #ddd', padding: '10px' }}>
              <h3>{product.name}</h3>
              <p>Price: ${product.price}</p>
              
              {/* Using the reusable component here */}
              <AddToCartButton onClick={() => handleAddToCart(product)} />
            </div>
          ))}
        </div>

        <section style={{ marginTop: '40px' }}>
          <h2>Cart ({cart.length} items)</h2>
          {/* Cart display logic */}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;