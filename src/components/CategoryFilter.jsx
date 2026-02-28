
import React from 'react';
import { categories } from '../data/products';

const CategoryFilter = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="mb-8 overflow-x-auto">
      <div className="flex space-x-2 pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`whitespace-nowrap px-4 py-2 rounded-full transition-colors ${
              selectedCategory === category
                ? 'bg-tendora-secondary text-white'
                : 'bg-tendora-primary text-gray-700 hover:bg-opacity-80'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
