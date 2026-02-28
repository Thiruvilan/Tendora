
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-tendora-primary py-10 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-tendora-secondary mb-4">Tendora</h3>
            <p className="text-gray-600 mb-4">
              Your one-stop shop for all things trendy and delightful.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-tendora-secondary hover:text-gray-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-tendora-secondary hover:text-gray-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-tendora-secondary hover:text-gray-600 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Shop</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 hover:text-tendora-secondary transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/trending" className="text-gray-600 hover:text-tendora-secondary transition-colors">
                  Trending
                </Link>
              </li>
              <li>
                <Link to="/offers" className="text-gray-600 hover:text-tendora-secondary transition-colors">
                  Special Offers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Account</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/profile" className="text-gray-600 hover:text-tendora-secondary transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-600 hover:text-tendora-secondary transition-colors">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-gray-600 hover:text-tendora-secondary transition-colors">
                  Login / Register
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Help</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-600 hover:text-tendora-secondary transition-colors">
                  Customer Service
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-tendora-secondary transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-tendora-secondary transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-10 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Tendora. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
