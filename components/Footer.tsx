
import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#f85606] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl italic">Z</span>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Zen<span className="text-[#f85606]">Shop</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              ZenShop is Pakistan's leading online marketplace, offering a wide range of products with the promise of fast delivery and excellent customer service.
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#f85606] hover:text-white transition-all">
                <Facebook size={18} />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#f85606] hover:text-white transition-all">
                <Instagram size={18} />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#f85606] hover:text-white transition-all">
                <Twitter size={18} />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#f85606] hover:text-white transition-all">
                <Youtube size={18} />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Customer Care</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-[#f85606] transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-[#f85606] transition-colors">How to Buy</a></li>
              <li><a href="#" className="hover:text-[#f85606] transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-[#f85606] transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-[#f85606] transition-colors">Purchase Protection</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-[#f85606] transition-colors">ZenShop Logistics</a></li>
              <li><a href="#" className="hover:text-[#f85606] transition-colors">Sell on ZenShop</a></li>
              <li><a href="#" className="hover:text-[#f85606] transition-colors">Join ZenAffiliate</a></li>
              <li><a href="#" className="hover:text-[#f85606] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#f85606] transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Get In Touch</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#f85606] shrink-0" />
                <span>123 Market Street, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#f85606] shrink-0" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#f85606] shrink-0" />
                <span>support@zenshop.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p>© 2024 ZenShop. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
               <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-2 opacity-50 grayscale hover:grayscale-0 transition-all" alt="Visa" />
               <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" alt="Mastercard" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
