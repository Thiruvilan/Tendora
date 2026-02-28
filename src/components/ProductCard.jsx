
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card card-hover block">
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-card-image transition-transform duration-300 hover:scale-105"
        />
        {product.discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            {product.discount}% OFF
          </div>
        )}
        {product.trending && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded">
            Trending
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-medium text-gray-800 mb-1">{product.name}</h3>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            {product.discount > 0 ? (
              <>
                <span className="text-lg font-semibold text-gray-900">
                  ₹{Math.round(product.price * (1 - product.discount / 100))}
                </span>
                <span className="ml-2 text-sm text-gray-500 line-through">₹{product.price}</span>
              </>
            ) : (
              <span className="text-lg font-semibold text-gray-900">₹{product.price}</span>
            )}
          </div>
          <div className="flex items-center space-x-1">
            <Heart className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-500">{product.likes}</span>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">{product.category}</span>
          <button 
            onClick={handleAddToCart}
            className="btn-primary py-1 px-2 text-sm flex items-center"
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
