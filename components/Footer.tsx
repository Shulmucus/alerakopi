'use client';

import React from 'react';
import Link from 'next/link';
import { InstagramIcon, WhatsAppIcon, MailIcon } from './Icons';
import { siteConfig } from '../lib/config';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2A1E17] text-white/80 pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6 lg:col-span-1">
            <Link href="#" className="font-serif text-2xl font-medium tracking-tight text-white block">
              ALERA KOPI
            </Link>
            <p className="text-sm leading-relaxed max-w-xs text-white/60">
              {siteConfig.description}
            </p>
            <div className="flex space-x-4">
              <a 
                href={`https://instagram.com/${siteConfig.instagram}`} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#B76E52] hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon width={18} height={18} />
              </a>
              <a 
                href={`https://wa.me/${siteConfig.whatsappNumber}`} 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon width={18} height={18} />
              </a>
              <a 
                href={`mailto:${siteConfig.email}`} 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#B76E52] hover:text-white transition-colors"
                aria-label="Email"
              >
                <MailIcon width={18} height={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-lg text-white mb-6">Navigasi</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">Beranda</Link></li>
              <li><Link href="#produk" className="hover:text-white transition-colors">Produk</Link></li>
              <li><Link href="#tentang" className="hover:text-white transition-colors">Tentang Kami</Link></li>
              <li><Link href="#faq" className="hover:text-white transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-white mb-6">Kontak</h4>
            <ul className="space-y-4 text-sm">
              <li><span className="text-white/40 block mb-1">WhatsApp</span>+{siteConfig.whatsappNumber}</li>
              <li><span className="text-white/40 block mb-1">Email</span>{siteConfig.email}</li>
              <li><span className="text-white/40 block mb-1">Operasional</span>Senin - Sabtu (09:00 - 17:00 WIB)</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg text-white mb-6">Newsletter</h4>
            <p className="text-sm text-white/60 mb-4">
              Dapatkan info rilisan kopi terbaru dan penawaran spesial.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Anda" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white w-full focus:outline-none focus:border-[#B76E52] transition-colors placeholder:text-white/30"
              />
              <button 
                type="submit" 
                className="bg-[#B76E52] hover:bg-[#A05C42] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Kirim
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>&copy; {currentYear} {siteConfig.name}. Hak Cipta Dilindungi.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
            <Link href="#" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
