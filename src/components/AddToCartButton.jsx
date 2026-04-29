import React from 'react';

const AddToCartButton = ({ onClick, label = "Add to Cart" }) => {
  return (
    <button 
      className="add-to-cart-btn" 
      onClick={onClick}
      style={{
        padding: '10px 15px',
        backgroundColor: '#27ae60',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
      }}
    >
      {label}
    </button>
  );
};

export default AddToCartButton;