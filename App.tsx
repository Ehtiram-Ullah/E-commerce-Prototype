
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Product, ViewType } from './types';
import { INITIAL_PRODUCTS } from './constants';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetails from './pages/ProductDetails';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  // Load products from localStorage or use initial data
  useEffect(() => {
    const saved = localStorage.getItem('zenshop_products');
    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('zenshop_products', JSON.stringify(INITIAL_PRODUCTS));
    }
  }, []);

  const handleUpdateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('zenshop_products', JSON.stringify(newProducts));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage products={products} />} />
          <Route path="/product/:id" element={<ProductDetails products={products} />} />
          <Route path="/admin" element={<AdminDashboard products={products} />} />
          <Route 
            path="/admin/products" 
            element={
              <AdminProducts 
                products={products} 
                onUpdate={handleUpdateProducts} 
              />
            } 
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;
