import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { FiShoppingCart } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.thumbnail} alt={product.title} className="product-image" loading="lazy" />
      </div>
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <div className="product-title" title={product.title}>{product.title}</div>
        <div className="product-price-row">
          <div className="product-price">${product.price.toFixed(2)}</div>
          <button 
            className="add-to-cart-btn" 
            onClick={() => addToCart(product)}
            title="Add to cart"
          >
            <FiShoppingCart />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
