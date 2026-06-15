'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MenuIcon, XIcon, ShoppingCartIcon } from './Icons';
import { useCart } from './CartProvider';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#' },
    { name: 'Produk', href: '#produk' },
    { name: 'Tentang Kami', href: '#tentang' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav 
      className={cn(
        'fixed top-0 w-full z-40 transition-all duration-300',
        isScrolled ? 'bg-[#F8F5EF]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#" className="font-serif text-2xl font-medium tracking-tight text-[#3B2A21]">
            ALERA KOPI
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-[#222222]/80 hover:text-[#B76E52] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button 
              id="cart-icon"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-[#3B2A21] hover:text-[#B76E52] transition-colors"
              aria-label="Cart"
            >
              <ShoppingCartIcon />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-[#B76E52] text-white text-[10px] font-bold rounded-full flex items-center justify-center translate-x-1 -translate-y-1">
                  {totalItems}
                </span>
              )}
            </button>
            
            <a 
              href="#produk" 
              className="hidden md:flex items-center justify-center px-6 py-2.5 bg-[#3B2A21] hover:bg-[#2A1E17] text-white rounded-full text-sm font-medium transition-all hover:shadow-lg"
            >
              Pesan Sekarang
            </a>

            <button 
              className="md:hidden p-2 text-[#3B2A21]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#F8F5EF] border-t border-[#3B2A21]/10 shadow-xl py-4 flex flex-col px-6 space-y-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-lg font-medium text-[#222222] hover:text-[#B76E52] py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="#produk" 
            className="w-full py-3 bg-[#3B2A21] text-white text-center rounded-full font-medium mt-4"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Pesan Sekarang
          </a>
        </div>
      )}
    </nav>
  );
}
