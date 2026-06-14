'use client';

import React from 'react';
import { useCart } from './CartProvider';
import { XIcon, MinusIcon, PlusIcon, TrashIcon, WhatsAppIcon } from './Icons';
import { formatCurrency, generateWhatsAppLink } from '../lib/utils';
import Image from 'next/image';

export function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, updateQuantity, removeFromCart, totalPrice } = useCart();

  const handleCheckout = () => {
    const link = generateWhatsAppLink(items, totalPrice);
    window.open(link, '_blank');
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full md:w-[400px] bg-[#F8F5EF] shadow-2xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b border-[#3B2A21]/10">
          <h2 className="font-serif text-2xl text-[#3B2A21]">Keranjang Belanja</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 text-[#3B2A21] hover:bg-[#3B2A21]/5 rounded-full transition-colors"
          >
            <XIcon />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 text-[#3B2A21]/60">
              <div className="w-16 h-16 rounded-full bg-[#3B2A21]/5 flex items-center justify-center">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
              </div>
              <p>Keranjang masih kosong</p>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div 
                    className="w-20 h-20 rounded-md shrink-0 flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${item.gradientFrom}, ${item.gradientTo})` }}
                  >
                    <span className="text-white/80 font-serif text-sm">Alera</span>
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-medium text-[#222222]">{item.name}</h3>
                      <p className="text-sm text-[#3B2A21]/60">{item.weight}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <p className="font-medium text-[#3B2A21]">{formatCurrency(item.price)}</p>
                      <div className="flex items-center gap-3 bg-white px-2 py-1 rounded-full shadow-sm border border-[#3B2A21]/5">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:text-[#B76E52] transition-colors"
                        >
                          {item.quantity === 1 ? <TrashIcon width={14} height={14} /> : <MinusIcon width={14} height={14} />}
                        </button>
                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:text-[#B76E52] transition-colors"
                        >
                          <PlusIcon width={14} height={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#3B2A21]/10 space-y-4">
            <div className="flex justify-between items-center text-lg">
              <span className="text-[#3B2A21]/80">Subtotal</span>
              <span className="font-serif font-medium text-[#222222]">{formatCurrency(totalPrice)}</span>
            </div>
            <p className="text-sm text-[#3B2A21]/60">Pengiriman dan pajak dihitung saat checkout melalui WhatsApp.</p>
            <button 
              onClick={handleCheckout}
              className="w-full py-4 px-6 bg-[#3B2A21] hover:bg-[#2A1E17] text-white rounded-full font-medium transition-all flex items-center justify-center gap-2 group"
            >
              <WhatsAppIcon className="group-hover:scale-110 transition-transform" />
              Checkout via WhatsApp
            </button>
          </div>
        )}
      </div>
    </>
  );
}
