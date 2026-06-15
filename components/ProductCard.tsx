'use client';

import React from 'react';
import { Product } from '../data/products';
import { ProductModel } from '../lib/ProductModel';
import { useCart } from './CartProvider';
import { PlusIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  const { addToCart } = useCart();
  
  // Encapsulate formatting logic inside our OOP model
  const model = new ProductModel(product);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal when clicking 'Add to Cart'
    addToCart(product, 1, e);
  };

  return (
    <div 
      className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#3B2A21]/5 cursor-pointer"
      onClick={onClick}
    >
      {/* Image Placeholder */}
      <div 
        className="relative h-48 md:h-64 w-full flex items-center justify-center overflow-hidden"
        style={model.gradientStyle}
      >
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300"></div>
        <div className="z-10 text-white/80 font-serif text-xl md:text-2xl tracking-widest transform group-hover:scale-105 transition-transform duration-500">
          ALERA
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 md:top-4 md:left-4 flex flex-col gap-1 md:gap-2 z-20">
          {model.isBestSeller && (
            <span className="bg-[#B76E52] text-white text-[10px] md:text-xs font-medium px-2 py-0.5 md:px-3 md:py-1 rounded-full uppercase tracking-wider shadow-sm">
              Best Seller
            </span>
          )}
          {model.isNew && (
            <span className="bg-[#3B2A21] text-white text-[10px] md:text-xs font-medium px-2 py-0.5 md:px-3 md:py-1 rounded-full uppercase tracking-wider shadow-sm">
              Baru
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-6 flex flex-col flex-1">
        <div className="mb-3 md:mb-4">
          <p className="text-[#B76E52] text-[10px] md:text-xs font-medium uppercase tracking-wider mb-1 truncate">
            {model.fullLocation}
          </p>
          <h3 className="font-serif text-lg md:text-xl text-[#222222] mb-1 md:mb-2 line-clamp-1">{model.name}</h3>
          <p className="text-xs md:text-sm text-[#3B2A21]/70 leading-relaxed line-clamp-2">
            {model.joinedNotes}
          </p>
        </div>

        <div className="mt-auto">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-3 md:mb-4 text-[10px] md:text-sm text-[#3B2A21]/60 gap-1">
            <span>{model.roast} Roast</span>
            <span>{model.weight}</span>
          </div>
          
          <div className="flex items-center justify-between mt-2 md:mt-0">
            <span className="font-medium text-sm md:text-lg text-[#3B2A21]">{model.formattedPrice}</span>
            <button
              onClick={handleAddToCart}
              className="w-8 h-8 md:w-10 md:h-10 shrink-0 rounded-full bg-[#F8F5EF] text-[#3B2A21] flex items-center justify-center hover:bg-[#3B2A21] hover:text-white transition-colors group-hover:shadow-md"
              aria-label="Add to cart"
            >
              <PlusIcon className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
