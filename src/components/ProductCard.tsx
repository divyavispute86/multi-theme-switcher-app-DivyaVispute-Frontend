import React from 'react';

interface Props {
  product: {
    id: number;
    title: string;
    price: number;
    image: string;
    description?: string;
  };
}

const ProductCard: React.FC<Props> = ({ product }) => (
  <div className="product-card p-6 fade-in-up">
    <div className="relative overflow-hidden rounded-lg mb-4">
      <img 
        src={product.image} 
        alt={product.title} 
        className="product-image w-full h-48 object-contain bg-white rounded-lg"
      />
      <div className="absolute top-2 right-2 bg-gradient-to-r from-green-400 to-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium">
        ${product.price}
      </div>
    </div>
    <div className="space-y-3">
      <h3 className="text-lg font-semibold line-clamp-2 leading-tight">
        {product.title}
      </h3>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-green-600">
          ${product.price}
        </span>
        <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
          Add to Cart
        </button>
      </div>
      {product.description && (
        <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
          {product.description}
        </p>
      )}
    </div>
  </div>
);

export default ProductCard;