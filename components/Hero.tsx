'use client';

import React from 'react';
import { WhatsAppIcon, CoffeeLeafIcon, CoffeeBeanIcon, PourOverIcon } from './Icons';
import { siteConfig } from '../lib/config';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#B76E52]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

      {/* Coffee Decorations */}
      <div className="absolute top-32 left-10 md:left-24 text-[#3B2A21]/5 rotate-45 pointer-events-none">
        <CoffeeLeafIcon width={120} height={120} />
      </div>
      <div className="absolute bottom-32 right-10 md:right-24 text-[#B76E52]/10 -rotate-12 pointer-events-none">
        <CoffeeBeanIcon width={80} height={80} />
      </div>
      <div className="absolute top-[20%] right-[10%] md:right-[30%] text-[#3B2A21]/5 -rotate-12 pointer-events-none">
        <CoffeeBeanIcon width={40} height={40} />
      </div>
      <div className="absolute bottom-[20%] left-[20%] md:left-[40%] text-[#B76E52]/5 rotate-[30deg] pointer-events-none">
        <PourOverIcon width={160} height={160} />
      </div>
      <div className="absolute top-[50%] left-[5%] md:left-[10%] text-[#3B2A21]/5 -rotate-[20deg] pointer-events-none">
        <CoffeeBeanIcon width={50} height={50} />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="max-w-2xl space-y-8">
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-[#3B2A21]">
              Tidak Semua Kopi <br className="hidden md:block" />
              <span className="italic font-light text-[#B76E52]">harus mengikuti arus.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-[#222222]/70 leading-relaxed max-w-lg">
              {siteConfig.description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="#produk"
                className="px-8 py-4 bg-[#3B2A21] hover:bg-[#2A1E17] text-white rounded-full font-medium text-center transition-all hover:shadow-xl hover:-translate-y-0.5"
              >
                Belanja Kopi
              </a>
              <a 
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-white border border-[#3B2A21]/20 hover:border-[#3B2A21]/40 text-[#3B2A21] rounded-full font-medium text-center transition-all flex items-center justify-center gap-2 group hover:bg-[#F8F5EF]"
              >
                <WhatsAppIcon className="group-hover:text-[#25D366] transition-colors" />
                Chat WhatsApp
              </a>
            </div>
          </div>

          {/* Image/Visual Element */}
          <div className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full rounded-2xl overflow-hidden group">
            {/* Using a sophisticated CSS gradient as a placeholder that looks premium */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#8B5E3C] via-[#5C3820] to-[#2E1A0E] opacity-90 transition-transform duration-700 group-hover:scale-105"></div>
            
            {/* Placeholder graphic for coffee bag/cup */}
            <div className="absolute inset-0 flex items-center justify-center flex-col text-white/40">
              <div className="w-48 h-64 border-2 border-white/20 rounded-lg flex items-center justify-center relative">
                <div className="absolute top-0 w-full h-8 border-b-2 border-white/20"></div>
                <span className="font-serif text-2xl tracking-widest">ALERA</span>
              </div>
              <p className="mt-6 text-sm font-light tracking-wider">PREMIUM COFFEE BEANS</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
