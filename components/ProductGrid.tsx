'use client';

import React, { useState } from 'react';
import { products, Product } from '../data/products';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';
import { ProductModel } from '../lib/ProductModel';
import { CoffeeBeanIcon, CoffeeLeafIcon, CoffeeCupIcon } from './Icons';

export function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<ProductModel | null>(null);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(new ProductModel(product));
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <section id="produk" className="py-24 bg-[#F8F5EF] relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-40 left-[10%] text-[#3B2A21]/5 -rotate-45 pointer-events-none hidden md:block">
        <CoffeeBeanIcon width={60} height={60} />
      </div>
      <div className="absolute top-[30%] right-[8%] text-[#B76E52]/5 rotate-[15deg] pointer-events-none hidden xl:block">
        <CoffeeCupIcon width={120} height={120} />
      </div>
      <div className="absolute bottom-[20%] right-[5%] text-[#B76E52]/5 rotate-12 pointer-events-none hidden lg:block">
        <CoffeeLeafIcon width={100} height={100} />
      </div>
      <div className="absolute top-1/2 right-[15%] text-[#3B2A21]/5 rotate-90 pointer-events-none hidden md:block">
        <CoffeeBeanIcon width={40} height={40} />
      </div>
      <div className="absolute bottom-[10%] left-[8%] text-[#3B2A21]/5 -rotate-12 pointer-events-none hidden lg:block">
        <CoffeeLeafIcon width={80} height={80} />
      </div>
      <div className="absolute top-[60%] left-[12%] text-[#B76E52]/5 rotate-45 pointer-events-none hidden md:block">
        <CoffeeBeanIcon width={50} height={50} />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-[#3B2A21] mb-6">
            Koleksi Kopi Kami
          </h2>
          <p className="text-lg text-[#222222]/70">
            Jelajahi berbagai pilihan biji kopi spesialti dari seluruh penjuru Nusantara. 
            Setiap profil sangrai disesuaikan untuk menonjolkan karakter unik dari masing-masing daerah.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-8">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => handleProductClick(product)} 
            />
          ))}
        </div>
      </div>
      
      {/* Product Details Modal */}
      <ProductModal productModel={selectedProduct} onClose={handleCloseModal} />
    </section>
  );
}
