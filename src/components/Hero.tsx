import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Play, Users, Star, BookOpen } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden" id="hero">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-brand-50 rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-brand-100 rounded-full blur-3xl opacity-30 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-brand-100">
              <Star className="w-4 h-4 fill-current" />
              <span>Platform Belajar Bisnis Digital No. 1 di Indonesia</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-display font-bold text-slate-900 leading-[1.1] mb-6">
              Kuasai Masa Depan <br />
              <span className="text-brand-600">Bisnis Digital</span> Dari Rumah
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">
              Belajar langsung dari praktisi industri. Akses kursus gratis dan premium untuk kembangkan karirmu di era digital yang dinamis.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="flex items-center justify-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-brand-700 transition-all hover:scale-105 shadow-xl shadow-brand-200">
                Lihat Kursus <ArrowRight className="w-5 h-5" />
              </button>
              <button className="flex items-center justify-center gap-2 bg-white text-slate-900 border-2 border-slate-100 px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-50 transition-all">
                <div className="bg-brand-100 p-1.5 rounded-full">
                  <Play className="w-4 h-4 text-brand-600 fill-current" />
                </div>
                Lihat Demo
              </button>
            </div>

            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img 
                      key={i}
                      src={`https://i.pravatar.cc/100?u=${i}`} 
                      className="w-10 h-10 rounded-full border-2 border-white ring-2 ring-slate-50"
                      alt="Student"
                    />
                  ))}
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">15.000+ Siswa</div>
                  <div className="text-xs text-slate-500">Telah bergabung</div>
                </div>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div className="flex items-center gap-2">
                <Users className="text-brand-600 w-5 h-5" />
                <span className="text-sm font-medium text-slate-600">Komunitas Aktif</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-brand-900/10 border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2670&auto=format&fit=crop" 
                alt="Belajar di Rumah"
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Card 1 */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-50 z-20"
            >
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Star className="text-green-600 w-5 h-5 fill-current" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Rating</div>
                  <div className="text-lg font-display font-bold">4.9 / 5.0</div>
                </div>
              </div>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-50 z-20"
            >
              <div className="flex items-center gap-3">
                <div className="bg-brand-600 p-2 rounded-lg text-white">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Materi</div>
                  <div className="text-lg font-display font-bold">50+ Modul Baru</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
