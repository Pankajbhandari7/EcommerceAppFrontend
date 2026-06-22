import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const CartContext = createContext();

const API_URL = 'http://localhost:5000/api/cart';
const USER_ID = 'guest_user'; 

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetchCart();
  }, []);

  useEffect(() => {
    // Update count when cart changes
    const count = cart.items?.reduce((total, item) => total + item.quantity, 0) || 0;
    setCartCount(count);
  }, [cart]);

  const fetchCart = async () => {
    try {
      const res = await axios.get(`${API_URL}/${USER_ID}`);
      setCart(res.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (product) => {
    try {
      const res = await axios.post(`${API_URL}/${USER_ID}`, {
        productId: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: 1
      });
      setCart(res.data);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      const res = await axios.put(`${API_URL}/${USER_ID}/${productId}`, { quantity });
      setCart(res.data);
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const res = await axios.delete(`${API_URL}/${USER_ID}/${productId}`);
      setCart(res.data);
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const cartTotal = cart.items?.reduce((total, item) => total + (item.price * item.quantity), 0) || 0;

  return (
    <CartContext.Provider value={{ 
      cart, 
      cartCount, 
      addToCart, 
      updateQuantity, 
      removeFromCart,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};
