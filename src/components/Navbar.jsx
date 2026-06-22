import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FiShoppingCart, FiSearch } from 'react-icons/fi';

const Navbar = ({ onSearch }) => {
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    onSearch(e.target.value);
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link to="/" className="nav-brand">
          <span>Eccomerce</span>App
        </Link>
        
        <div className="search-container">
          <FiSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="search-input"
            onChange={handleSearch}
          />
        </div>

        <Link to="/cart" className="nav-cart">
          <FiShoppingCart />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
