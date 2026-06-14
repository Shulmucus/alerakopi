'use client';

import React, { useState } from 'react';
import { ChevronDownIcon, CoffeeBeanIcon, PourOverIcon } from './Icons';
import { cn } from '../lib/utils';

const faqs = [
  {
    question: 'Berapa lama kopi ini akan tetap segar?',
    answer: 'Kami menyangrai kopi setiap minggu. Untuk kualitas terbaik, kami sarankan Anda menghabiskannya dalam waktu 1-2 bulan setelah tanggal sangrai (roast date). Simpan di tempat yang sejuk dan kedap udara.'
  },
  {
    question: 'Apakah bisa digiling halus untuk Espresso?',
    answer: 'Tentu. Silakan tambahkan catatan pada saat pemesanan melalui WhatsApp apakah Anda menginginkan biji utuh (whole beans) atau digiling (halus/medium/kasar).'
  },
  {
    question: 'Bagaimana sistem pengirimannya?',
    answer: 'Kami mengirimkan pesanan ke seluruh Indonesia menggunakan kurir reguler maupun kilat. Pemesanan sebelum jam 14:00 WIB akan dikirim pada hari yang sama.'
  },
  {
    question: 'Apakah ada harga khusus untuk pemesanan cafe/wholesale?',
    answer: 'Ya! Kami menyediakan program wholesale untuk kedai kopi dan restoran dengan harga spesial. Silakan hubungi tim kami via WhatsApp untuk katalog wholesale.'
  }
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#F8F5EF] relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-[15%] left-[5%] text-[#B76E52]/5 -rotate-12 pointer-events-none hidden md:block">
        <PourOverIcon width={100} height={100} />
      </div>
      <div className="absolute bottom-[20%] right-[10%] text-[#3B2A21]/5 rotate-45 pointer-events-none hidden lg:block">
        <CoffeeBeanIcon width={80} height={80} />
      </div>

      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-[#3B2A21] mb-4">
            Pertanyaan Umum
          </h2>
          <p className="text-lg text-[#222222]/70">
            Temukan jawaban untuk pertanyaan yang sering diajukan.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-sm border border-[#3B2A21]/5 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-medium text-[#222222] text-lg">{faq.question}</span>
                <ChevronDownIcon 
                  className={cn(
                    "text-[#B76E52] transition-transform duration-300 flex-shrink-0",
                    openIndex === index ? "rotate-180" : ""
                  )} 
                />
              </button>
              
              <div 
                className={cn(
                  "overflow-hidden transition-all duration-300 ease-in-out",
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                )}
              >
                <div className="px-6 pb-6 text-[#3B2A21]/70 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
