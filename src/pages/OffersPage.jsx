
import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import { getDiscountedProducts, getProductsByCategory } from '../data/products';

const OffersPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [offerProducts, setOfferProducts] = useState([]);

  useEffect(() => {
    // Get all discounted products
    const allDiscounted = getDiscountedProducts();
    
    // Filter by category if needed
    if (selectedCategory === 'All') {
      setOfferProducts(allDiscounted);
    } else {
      setOfferProducts(
        allDiscounted.filter(product => product.category === selectedCategory)
      );
    }
  }, [selectedCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-red-50 rounded-xl p-6 md:p-10 mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Special Offers</h1>
        <p className="text-gray-600">Great deals and discounts on your favorite products.</p>
      </div>
      
      <CategoryFilter 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />

      {offerProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {offerProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">No offers available in this category right now.</p>
        </div>
      )}
    </div>
  );
};

export default OffersPage;
