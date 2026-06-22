import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FiMinus, FiPlus, FiTrash2, FiArrowLeft } from 'react-icons/fi';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useContext(CartContext);

  if (!cart?.items || cart.items.length === 0) {
    return (
      <div className="container cart-page">
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items to your cart yet.</p>
          <Link to="/" className="btn-primary">Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-page">
      <div className="cart-header">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: 'var(--text-light)' }}>
          <FiArrowLeft /> Continue Shopping
        </Link>
        <h2>Shopping Cart</h2>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cart.items.map(item => (
            <div key={item.productId} className="cart-item">
              <img src={item.thumbnail} alt={item.title} className="cart-item-image" />
              
              <div className="cart-item-details">
                <div className="cart-item-title">{item.title}</div>
                <div className="cart-item-price">${item.price.toFixed(2)}</div>
              </div>

              <div className="cart-item-actions">
                <div className="quantity-control">
                  <button 
                    className="quantity-btn" 
                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  >
                    <FiMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button 
                    className="quantity-btn" 
                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  >
                    <FiPlus />
                  </button>
                </div>
                
                <button 
                  className="remove-btn" 
                  onClick={() => removeFromCart(item.productId)}
                  title="Remove item"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div style={{ marginTop: '20px' }}>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
