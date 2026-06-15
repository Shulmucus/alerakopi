'use client';

import React, { useEffect } from 'react';
import { ProductModel } from '../lib/ProductModel';
import { XIcon, PlusIcon } from './Icons';
import { useCart } from './CartProvider';

interface ProductModalProps {
  productModel: ProductModel | null;
  onClose: () => void;
}

export function ProductModal({ productModel, onClose }: ProductModalProps) {
  const { addToCart } = useCart();

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (productModel) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [productModel, onClose]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (productModel) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [productModel]);

  if (!productModel) return null;

  const handleAddToCart = (e: React.MouseEvent) => {
    addToCart(productModel.rawProduct, 1, e);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all max-h-[90vh]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/50 backdrop-blur-md rounded-full text-white md:text-[#3B2A21] md:bg-black/5 md:hover:bg-black/10 transition-colors"
        >
          <XIcon />
        </button>

        {/* Visual / Image Side */}
        <div 
          className="w-full md:w-1/2 h-64 md:h-auto flex items-center justify-center relative shrink-0"
          style={productModel.gradientStyle}
        >
          <div className="z-10 text-white/90 font-serif text-4xl tracking-widest drop-shadow-lg">
            ALERA
          </div>
          <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
            {productModel.isBestSeller && (
              <span className="bg-[#B76E52] text-white text-xs font-medium px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Best Seller
              </span>
            )}
            {productModel.isNew && (
              <span className="bg-[#3B2A21] text-white text-xs font-medium px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                Baru
              </span>
            )}
          </div>
        </div>

        {/* Details Side */}
        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col overflow-y-auto">
          <div className="mb-2">
            <span className="text-[#B76E52] text-sm font-medium uppercase tracking-wider">
              {productModel.fullLocation}
            </span>
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl text-[#222222] mb-4">
            {productModel.name}
          </h2>

          <p className="text-[#3B2A21]/80 leading-relaxed mb-6 font-light">
            {productModel.description}
          </p>

          <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
            <div>
              <p className="text-xs text-[#3B2A21]/50 uppercase tracking-wider mb-1">Roast Profile</p>
              <p className="font-medium text-[#222222]">{productModel.roast}</p>
            </div>
            <div>
              <p className="text-xs text-[#3B2A21]/50 uppercase tracking-wider mb-1">Process</p>
              <p className="font-medium text-[#222222]">{productModel.process}</p>
            </div>
            <div>
              <p className="text-xs text-[#3B2A21]/50 uppercase tracking-wider mb-1">Weight</p>
              <p className="font-medium text-[#222222]">{productModel.weight}</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="text-xs text-[#3B2A21]/50 uppercase tracking-wider mb-1">Tasting Notes</p>
              <p className="font-medium text-[#222222]">{productModel.joinedNotes}</p>
            </div>
          </div>

          <div className="mt-auto pt-8 border-t border-[#3B2A21]/10">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[#3B2A21]/70">Harga</span>
              <span className="font-serif text-3xl text-[#3B2A21]">{productModel.formattedPrice}</span>
            </div>
            
            <button
              onClick={handleAddToCart}
              className="w-full py-4 px-6 bg-[#3B2A21] hover:bg-[#2A1E17] text-white rounded-full font-medium transition-all flex items-center justify-center gap-2 group hover:shadow-lg hover:-translate-y-0.5"
            >
              <PlusIcon className="w-5 h-5 group-hover:rotate-90 transition-transform" />
              Tambahkan ke Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
