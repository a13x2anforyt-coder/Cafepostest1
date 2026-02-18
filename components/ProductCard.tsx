import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
  onImageClick: (imgUrl: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, onImageClick }) => {
  const isSoldOut = product.status === 'Sold Out';

  return (
    <div className={`group h-full flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 transition-all duration-300 overflow-hidden relative ${isSoldOut ? 'opacity-70' : 'hover:shadow-xl hover:-translate-y-2 cursor-pointer'}`}>
      
      {/* Sold Out Overlay */}
      {isSoldOut && (
        <div className="absolute inset-0 z-20 bg-gray-900/10 flex items-center justify-center pointer-events-none">
          <div className="bg-red-500 text-white px-4 py-1 transform -rotate-12 font-bold shadow-lg text-lg border-2 border-white">
            SOLD OUT
          </div>
        </div>
      )}

      <div 
        className="relative h-48 overflow-hidden"
        onClick={(e) => {
          e.stopPropagation();
          onImageClick(product.image);
        }}
      >
        <img 
          src={product.image} 
          alt={product.name} 
          className={`w-full h-full object-cover transition-transform duration-500 ${!isSoldOut && 'group-hover:scale-110'}`}
        />
        {product.description && (
          <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-1 text-center translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
            {product.description}
          </div>
        )}
      </div>
      <div 
        className="p-4 flex flex-col flex-grow"
        onClick={() => !isSoldOut && onClick(product)}
      >
        <h5 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h5>
        <div className="mt-auto pt-2 border-t border-gray-50 flex justify-between items-center">
          <div className="flex flex-col">
            <p className="text-blue-600 font-bold text-xl">{product.price} ฿</p>
            {product.unit && <p className="text-xs text-gray-400">per {product.unit}</p>}
          </div>
          <button 
            disabled={isSoldOut}
            className={`rounded-full w-8 h-8 flex items-center justify-center transition-colors ${
              isSoldOut 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white'
            }`}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;