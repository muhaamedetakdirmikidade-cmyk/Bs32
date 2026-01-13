
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group">
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-100 rounded-2xl mb-4">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur text-slate-900 px-3 py-1 text-[10px] font-black uppercase tracking-wider rounded-full shadow-sm">
            {product.tag}
          </span>
        </div>
        <button 
          onClick={() => onAddToCart(product)}
          className="absolute bottom-4 left-4 right-4 bg-slate-900 text-white py-3 rounded-xl translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 font-bold text-sm shadow-xl flex items-center justify-center gap-2"
        >
          <i className="fa-solid fa-plus"></i> Add to Cart
        </button>
      </div>
      <div>
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-semibold text-slate-900 text-lg group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>
          <p className="font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </p>
        </div>
        <p className="text-slate-500 text-sm line-clamp-1">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
