import React from 'react';
import { CoffeeLeafIcon, CoffeeCupIcon } from './Icons';

const origins = [
  { name: 'Gayo', color: 'from-[#8B5E3C] to-[#5C3820]' },
  { name: 'Toraja', color: 'from-[#5C3820] to-[#2E1A0E]' },
  { name: 'Flores', color: 'from-[#7A4A2E] to-[#4A2C14]' },
  { name: 'Kintamani', color: 'from-[#9B7048] to-[#6B4A28]' },
  { name: 'Java Preanger', color: 'from-[#6B4423] to-[#3B2A21]' },
];

export function OriginsSection() {
  return (
    <section className="py-24 bg-white overflow-hidden relative">
      {/* Background Decorations */}
      <div className="absolute top-[10%] right-[10%] text-[#3B2A21]/5 rotate-45 pointer-events-none hidden md:block">
        <CoffeeLeafIcon width={140} height={140} />
      </div>
      <div className="absolute bottom-[10%] left-[5%] text-[#B76E52]/5 -rotate-12 pointer-events-none hidden lg:block">
        <CoffeeCupIcon width={100} height={100} />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl text-[#3B2A21] leading-tight">
              Kekayaan Kopi <br />
              <span className="italic text-[#B76E52]">Nusantara</span>
            </h2>
            <p className="text-lg text-[#222222]/70 leading-relaxed">
              Indonesia dianugerahi tanah vulkanis yang subur dan iklim mikro yang beragam, 
              menciptakan surga bagi tanaman kopi. Dari ujung Sumatera hingga dataran tinggi Papua, 
              setiap daerah menghasilkan biji kopi dengan karakter rasa yang unik dan luar biasa.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              {origins.map((origin) => (
                <div key={origin.name} className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${origin.color}`}></div>
                  <span className="text-[#3B2A21] font-medium">{origin.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:w-1/2 w-full">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="h-64 rounded-2xl bg-gradient-to-br from-[#8B5E3C] to-[#5C3820] p-6 flex items-end">
                  <span className="text-white font-serif text-xl">Sumatera</span>
                </div>
                <div className="h-48 rounded-2xl bg-gradient-to-br from-[#6B4423] to-[#3B2A21] p-6 flex items-end">
                  <span className="text-white font-serif text-xl">Jawa</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-48 rounded-2xl bg-gradient-to-br from-[#5C3820] to-[#2E1A0E] p-6 flex items-end">
                  <span className="text-white font-serif text-xl">Sulawesi</span>
                </div>
                <div className="h-64 rounded-2xl bg-gradient-to-br from-[#7A4A2E] to-[#4A2C14] p-6 flex items-end">
                  <span className="text-white font-serif text-xl">Nusa Tenggara</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
