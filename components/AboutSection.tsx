import React from 'react';
import { CoffeeBeanIcon, PourOverIcon } from './Icons';

export function AboutSection() {
  return (
    <section id="tentang" className="py-32 bg-[#3B2A21] text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/3"></div>

      {/* Coffee Icon Decorations */}
      <div className="absolute top-[20%] left-[5%] text-white/5 -rotate-12 pointer-events-none hidden md:block">
        <CoffeeBeanIcon width={80} height={80} />
      </div>
      <div className="absolute bottom-[20%] right-[10%] text-white/5 rotate-45 pointer-events-none hidden lg:block">
        <PourOverIcon width={120} height={120} />
      </div>

      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
          Dari Indonesia untuk <br className="hidden sm:block" />
          <span className="italic text-[#B76E52]">Penikmat Kopi.</span>
        </h2>
        
        <div className="space-y-6 text-lg md:text-xl text-white/80 leading-relaxed font-light">
          <p>
            Alera Kopi lahir dari kecintaan yang mendalam terhadap kopi spesialti Indonesia. 
            Kami percaya bahwa setiap cangkir kopi menceritakan kisah perjalanan panjang—dari 
            tangan petani di dataran tinggi, proses pascapanen yang teliti, hingga profil 
            sangrai yang presisi.
          </p>
          <p>
            Misi kami sederhana: menghadirkan biji kopi pilihan dari berbagai daerah di Indonesia 
            dengan fokus pada kualitas, kesegaran, dan pengalaman menikmati kopi yang istimewa 
            di rumah Anda.
          </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center border-t border-white/10 pt-16">
          <div>
            <div className="text-3xl font-serif text-[#B76E52] mb-2">100%</div>
            <div className="text-white/70">Kopi Indonesia</div>
          </div>
          <div>
            <div className="text-3xl font-serif text-[#B76E52] mb-2">Fresh</div>
            <div className="text-white/70">Roasted on Order</div>
          </div>
          <div>
            <div className="text-3xl font-serif text-[#B76E52] mb-2">Premium</div>
            <div className="text-white/70">Quality Beans</div>
          </div>
        </div>
      </div>
    </section>
  );
}
