
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types';
import { WHATSAPP_NUMBER } from '../constants';
import { ArrowLeft, MessageCircle, Heart, Share2, Info, Star } from 'lucide-react';

interface ProductDetailsProps {
  products: Product[];
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ products }) => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
        <Link to="/" className="text-[#f85606] hover:underline flex items-center gap-2">
          <ArrowLeft size={20} /> Back to Home
        </Link>
      </div>
    );
  }

  const handleWhatsAppClick = () => {
    const message = `Hi ZenShop! I'm interested in buying:
    *Product:* ${product.name}
    *Price:* $${product.price.toFixed(2)}
    *Link:* ${window.location.href}`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-[#f85606] mb-8 transition-colors">
          <ArrowLeft size={20} /> Back to Products
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Section */}
            <div className="p-4 sm:p-8 bg-gray-100 flex items-center justify-center">
              <div className="relative group w-full max-w-md">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-auto rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-lg">
                  <Heart size={24} />
                </button>
              </div>
            </div>

            {/* Details Section */}
            <div className="p-6 sm:p-12 flex flex-col">
              <div className="mb-6">
                <span className="inline-block bg-orange-100 text-[#f85606] text-xs font-bold px-3 py-1.5 rounded-full uppercase mb-4">
                  {product.category}
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 leading-tight">
                  {product.name}
                </h1>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={18} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-gray-400 text-sm">158 Reviews</span>
                  <span className="text-gray-300">|</span>
                  <span className="text-green-600 text-sm font-semibold flex items-center gap-1">
                    <ShieldCheck size={16} /> In Stock
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-4xl font-extrabold text-[#f85606]">
                    ${product.price.toFixed(2)}
                  </div>
                  <div className="text-xl text-gray-400 line-through">
                    ${(product.price * 1.3).toFixed(2)}
                  </div>
                  <div className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    -30%
                  </div>
                </div>
              </div>

              <div className="space-y-6 mb-10">
                <div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Description</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block mb-1">Standard Shipping</span>
                    <span className="text-sm font-semibold text-gray-800">2-3 Business Days</span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block mb-1">Return Policy</span>
                    <span className="text-sm font-semibold text-gray-800">14 Days Free Return</span>
                  </div>
                </div>
              </div>

              <div className="mt-auto space-y-4">
                <button 
                  onClick={handleWhatsAppClick}
                  className="w-full whatsapp-gradient text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-green-200 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
                >
                  <MessageCircle size={24} /> Order via WhatsApp
                </button>
                
                <div className="flex gap-4">
                  <button className="flex-grow bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-black transition-colors">
                    Add to Cart
                  </button>
                  <button className="p-4 bg-gray-100 text-gray-600 rounded-2xl hover:bg-gray-200 transition-colors">
                    <Share2 size={24} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Tabs */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
             <div className="p-3 bg-orange-50 rounded-lg text-orange-600">
               <Info size={24} />
             </div>
             <div>
               <h4 className="font-bold text-gray-900 mb-1">Product Details</h4>
               <p className="text-sm text-gray-500">Every item is checked for quality and authenticity before shipping.</p>
             </div>
           </div>
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
             <div className="p-3 bg-green-50 rounded-lg text-green-600">
               <ShieldCheck size={24} />
             </div>
             <div>
               <h4 className="font-bold text-gray-900 mb-1">Zen Guarantee</h4>
               <p className="text-sm text-gray-500">Get your money back if the product is not as described.</p>
             </div>
           </div>
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
             <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
               <MessageCircle size={24} />
             </div>
             <div>
               <h4 className="font-bold text-gray-900 mb-1">24/7 Support</h4>
               <p className="text-sm text-gray-500">Our customer team is always here to help with your purchase.</p>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// Internal utility to keep things clean
const ShieldCheck: React.FC<{size?: number, className?: string}> = ({size = 20, className = ""}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
  </svg>
);

export default ProductDetails;
