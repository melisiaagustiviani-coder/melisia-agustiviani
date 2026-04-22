import React from "react";
import { PageWrapper } from "../components/PageWrapper";
import { Mail, MapPin, Phone, Github, Instagram, Linkedin } from "lucide-react";

export const About: React.FC = () => {
  return (
    <PageWrapper>
      <div className="pt-32 pb-20 bg-brand-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-display font-bold mb-6">
                Membangun Generasi <br /> Digital Indonesia
              </h1>
              <p className="text-xl text-brand-100 leading-relaxed max-w-xl">
                DigiLearn Indonesia lahir dari visi untuk memberikan akses pendidikan bisnis digital berkualitas bagi semua orang, kapan saja, dan di mana saja.
              </p>
            </div>
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur p-8 rounded-3xl border border-white/10">
                  <div className="text-4xl font-display font-bold mb-2">15K+</div>
                  <div className="text-brand-300">Siswa Aktif</div>
                </div>
                <div className="bg-white/10 backdrop-blur p-8 rounded-3xl border border-white/10 mt-8">
                  <div className="text-4xl font-display font-bold mb-2">50+</div>
                  <div className="text-brand-300">Kursus Online</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg prose-slate mx-auto">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">Misi Kami</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Kami percaya bahwa hambatan terbesar dalam belajar adalah akses dan biaya. Oleh karena itu, DigiLearn menyediakan platform yang mudah diakses dengan kurikulum yang dirancang khusus oleh para profesional di bidangnya. Kami ingin setiap individu memiliki kesempatan yang sama untuk bersaing di pasar kerja global.
            </p>
            
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">Hubungi Kami</h2>
            <div className="grid sm:grid-cols-2 gap-8 not-prose">
              <div className="flex gap-4">
                <div className="bg-brand-50 p-3 rounded-2xl">
                  <Mail className="text-brand-600 w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Email</div>
                  <div className="text-slate-600">halo@digilearn.id</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-brand-50 p-3 rounded-2xl">
                  <Phone className="text-brand-600 w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Telepon</div>
                  <div className="text-slate-600">+62 812 3456 7890</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-brand-50 p-3 rounded-2xl">
                  <MapPin className="text-brand-600 w-6 h-6" />
                </div>
                <div>
                  <div className="font-bold text-slate-900">Kantor</div>
                  <div className="text-slate-600">Digital Hub, Jakarta</div>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <div className="flex gap-3">
                  <button className="p-3 rounded-full hover:bg-brand-50 text-slate-600 hover:text-brand-600 transition-colors">
                    <Instagram className="w-6 h-6" />
                  </button>
                  <button className="p-3 rounded-full hover:bg-brand-50 text-slate-600 hover:text-brand-600 transition-colors">
                    <Linkedin className="w-6 h-6" />
                  </button>
                  <button className="p-3 rounded-full hover:bg-brand-50 text-slate-600 hover:text-brand-600 transition-colors">
                    <Github className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
