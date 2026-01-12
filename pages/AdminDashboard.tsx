
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { LayoutDashboard, Package, Users, BarChart3, TrendingUp, PackagePlus, ShoppingBag } from 'lucide-react';

interface AdminDashboardProps {
  products: Product[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ products }) => {
  const totalValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);
  const totalStock = products.reduce((acc, p) => acc + p.stock, 0);

  const stats = [
    { label: 'Total Products', value: products.length, icon: Package, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Total Inventory', value: totalStock, icon: ShoppingBag, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: 'Stock Value', value: `$${totalValue.toLocaleString()}`, icon: BarChart3, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Sales Growth', value: '+12.5%', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-100' },
  ];

  return (
    <div className="flex h-full min-h-[calc(100vh-80px)]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col p-6 space-y-2">
        <Link to="/admin" className="flex items-center gap-3 px-4 py-3 bg-orange-50 text-[#f85606] rounded-xl font-bold">
          <LayoutDashboard size={20} /> Dashboard
        </Link>
        <Link to="/admin/products" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-colors">
          <Package size={20} /> Products
        </Link>
        <div className="flex items-center gap-3 px-4 py-3 text-gray-400 cursor-not-allowed">
          <Users size={20} /> Customers
        </div>
        <div className="flex items-center gap-3 px-4 py-3 text-gray-400 cursor-not-allowed">
          <BarChart3 size={20} /> Reports
        </div>
      </aside>

      {/* Content */}
      <main className="flex-grow p-6 sm:p-10 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <Link 
              to="/admin/products"
              className="bg-[#f85606] text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-[#d94a05] transition-colors"
            >
              <PackagePlus size={20} /> Manage Products
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Package size={20} className="text-[#f85606]" /> Recent Products
              </h3>
              <div className="space-y-4">
                {products.slice(0, 5).map((p) => (
                  <div key={p.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                    <img src={p.image} alt={p.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-grow">
                      <p className="font-bold text-gray-800 text-sm">{p.name}</p>
                      <p className="text-xs text-gray-400">{p.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#f85606]">${p.price}</p>
                      <p className={`text-[10px] font-bold ${p.stock < 10 ? 'text-red-500' : 'text-green-500'}`}>
                        {p.stock} units
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/admin/products" className="block text-center mt-6 text-[#f85606] text-sm font-bold hover:underline">
                View All Products
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center p-10">
               <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
                  <BarChart3 size={40} />
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced Analytics</h3>
               <p className="text-gray-500 text-sm max-w-xs mb-6">
                 Upgrade to the Pro version to see detailed visitor insights and conversion rates.
               </p>
               <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors">
                 Upgrade Now
               </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
