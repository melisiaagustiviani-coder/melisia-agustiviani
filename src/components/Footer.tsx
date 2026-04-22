import React from "react";
import { BookOpen, Instagram, Twitter, Youtube, Mail } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-brand-600 p-2 rounded-lg">
                <BookOpen className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tight">
                DigiLearn<span className="text-brand-600">ID</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed font-medium">
              Edukasi bisnis digital terbaik untuk masa depan karir Anda. Belajar kapan saja, di mana saja.
            </p>
            <div className="flex gap-4">
              <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-600 transition-colors">
                <Youtube className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Menu Utama</h4>
            <ul className="space-y-4 text-slate-400">
              <li><button className="hover:text-white transition-colors">Beranda</button></li>
              <li><button className="hover:text-white transition-colors">Katalog Kursus</button></li>
              <li><button className="hover:text-white transition-colors">Tentang Kami</button></li>
              <li><button className="hover:text-white transition-colors">Bantuan</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Kursus Unggulan</h4>
            <ul className="space-y-4 text-slate-400">
              <li><button className="hover:text-white transition-colors text-left uppercase text-xs tracking-widest font-bold">Digital Marketing</button></li>
              <li><button className="hover:text-white transition-colors text-left uppercase text-xs tracking-widest font-bold">Business Analyst</button></li>
              <li><button className="hover:text-white transition-colors text-left uppercase text-xs tracking-widest font-bold">Data Scientist</button></li>
              <li><button className="hover:text-white transition-colors text-left uppercase text-xs tracking-widest font-bold">Remote Work</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Newsletter</h4>
            <p className="text-slate-400 mb-6 text-sm">Dapatkan info promo dan modul baru setiap minggu.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Alamat Email" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-600"
              />
              <button className="absolute right-2 top-2 p-1.5 bg-brand-600 rounded-lg hover:bg-brand-700 transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © 2024 DigiLearn Indonesia. Semua hak cipta dilindungi.
          </p>
          <div className="flex gap-8 text-sm text-slate-500">
            <button className="hover:text-white">Kebijakan Privasi</button>
            <button className="hover:text-white">Syarat & Ketentuan</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
