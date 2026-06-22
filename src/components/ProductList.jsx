import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';

const ProductList = ({ searchQuery }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('https://dummyjson.com/products/categories');
       
        const catData = res.data.map(c => typeof c === 'string' ? c : c.slug);
        setCategories(catData.slice(0, 10)); // just take top 10 for simplicity
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let url = 'https://dummyjson.com/products?limit=24';
        
        if (searchQuery) {
          url = `https://dummyjson.com/products/search?q=${searchQuery}&limit=24`;
        } else if (selectedCategory) {
          url = `https://dummyjson.com/products/category/${selectedCategory}?limit=24`;
        }

        const res = await axios.get(url);
        setProducts(res.data.products);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery, selectedCategory]);

  return (
    <div className="container main-layout">
      <aside className="sidebar">
        <h3>Categories</h3>
        <ul className="category-list">
          <li 
            className={`category-item ${!selectedCategory ? 'active' : ''}`}
            onClick={() => setSelectedCategory('')}
          >
            All Products
          </li>
          {categories.map((cat, idx) => (
            <li 
              key={idx} 
              className={`category-item ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.replace('-', ' ')}
            </li>
          ))}
        </ul>
      </aside>

      <main>
        {searchQuery && <h3 style={{marginBottom: '20px', color: 'var(--text-light)'}}>Search results for "{searchQuery}"</h3>}
        {loading ? (
          <div className="loader-container">
            <div className="loader"></div>
          </div>
        ) : products.length > 0 ? (
          <div className="product-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>Try adjusting your search or category filter.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductList;
