
import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import { getTrendingProducts, getProductsByCategory } from '../data/products';

const TrendingPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [trendingProducts, setTrendingProducts] = useState([]);

  useEffect(() => {
    // Get all trending products
    const allTrending = getTrendingProducts();
    
    // Filter by category if needed
    if (selectedCategory === 'All') {
      setTrendingProducts(allTrending);
    } else {
      setTrendingProducts(
        allTrending.filter(product => product.category === selectedCategory)
      );
    }
  }, [selectedCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-tendora-primary rounded-xl p-6 md:p-10 mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Trending Products</h1>
        <p className="text-gray-600">Discover what's hot and in-demand right now.</p>
      </div>

      <CategoryFilter 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />

      {trendingProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {trendingProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500">No trending products found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default TrendingPage;
