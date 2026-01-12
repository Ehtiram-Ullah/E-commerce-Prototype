
import React, { useState } from 'react';
import { Product } from '../types';
import { CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { ArrowRight, Zap, ShieldCheck, Truck } from 'lucide-react';

interface HomePageProps {
  products: Product[];
}

const HomePage: React.FC<HomePageProps> = ({ products }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="pb-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-[#f85606] py-12 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-xl text-white">
            <h1 className="text-4xl sm:text-6xl font-extrabold mb-6 leading-tight">
              Quality Goods, <br/><span className="text-orange-200">Delivered Fast.</span>
            </h1>
            <p className="text-lg sm:text-xl text-orange-50 text-opacity-90 mb-8 leading-relaxed">
              Explore thousands of curated products from top brands. Shop smart, live better with ZenShop.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-white text-[#f85606] px-8 py-3.5 rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2">
                Shop Deals Now <ArrowRight size={20} />
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-3.5 rounded-full font-bold hover:bg-white hover:text-[#f85606] transition-all">
                Learn More
              </button>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block">
           <div className="w-full h-full opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-8 border-b">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Fast Shipping</h4>
              <p className="text-sm text-gray-500">Free delivery on orders over $50</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Safe Payments</h4>
              <p className="text-sm text-gray-500">100% secure payment gateway</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <Zap size={24} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Best Prices</h4>
              <p className="text-sm text-gray-500">Unbeatable daily flash deals</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Icons */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
          Browse Categories
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          <button 
            onClick={() => setActiveCategory('All')}
            className={`p-6 rounded-2xl flex flex-col items-center gap-3 transition-all ${
              activeCategory === 'All' 
              ? 'bg-[#f85606] text-white shadow-lg' 
              : 'bg-white text-gray-700 hover:shadow-md border border-gray-100'
            }`}
          >
            <span className="text-3xl">🏠</span>
            <span className="text-sm font-semibold">All</span>
          </button>
          {CATEGORIES.map((cat) => (
            <button 
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={`p-6 rounded-2xl flex flex-col items-center gap-3 transition-all ${
                activeCategory === cat.name 
                ? 'bg-[#f85606] text-white shadow-lg' 
                : 'bg-white text-gray-700 hover:shadow-md border border-gray-100'
              }`}
            >
              <span className="text-3xl">{cat.icon}</span>
              <span className="text-sm font-semibold">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              {activeCategory === 'All' ? 'Just For You' : `${activeCategory} Collection`}
            </h2>
            <p className="text-gray-500 mt-1">Found {filteredProducts.length} items</p>
          </div>
          <button className="text-[#f85606] font-semibold hover:underline flex items-center gap-1">
            View All <ArrowRight size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
