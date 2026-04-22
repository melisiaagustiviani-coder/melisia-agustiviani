import React from "react";
import { Hero } from "../components/Hero";
import { CourseCard } from "../components/CourseCard";
import { courses } from "../data/courses";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageWrapper } from "../components/PageWrapper";

export const Home: React.FC<{ 
  onExplore: () => void; 
  onSelectCourse: (id: string) => void;
  onViewDetails: (id: string) => void;
}> = ({ onExplore, onSelectCourse, onViewDetails }) => {
  const featuredCourses = courses.slice(0, 3);

  return (
    <PageWrapper>
      <Hero />
      
      {/* Featured Courses Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 mb-4">
                Kursus Terpopuler
              </h2>
              <p className="text-slate-600 max-w-2xl">
                Materi pilihan yang paling banyak dipelajari oleh siswa kami untuk membangun karir digital yang sukses.
              </p>
            </div>
            <button 
              onClick={onExplore}
              className="flex items-center gap-2 text-brand-600 font-bold hover:gap-3 transition-all"
            >
              Lihat Semua Kursus <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard 
                key={course.id} 
                course={course} 
                onSelect={onSelectCourse} 
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand-100 rounded-full blur-3xl opacity-50" />
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2670&auto=format&fit=crop" 
                alt="Community"
                className="relative z-10 rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div>
              <h2 className="text-3xl lg:text-5xl font-display font-bold text-slate-900 mb-8">
                Mengapa Memilih <br /> DigiLearn Indonesia?
              </h2>
              
              <div className="space-y-6">
                {[
                  { title: "Kurikulum Terupdate", desc: "Materi disesuaikan dengan kebutuhan industri saat ini." },
                  { title: "Mentor Praktisi", desc: "Belajar langsung dari ahli yang berpengalaman di bidangnya." },
                  { title: "Sertifikat Digital", desc: "Dapatkan pengakuan resmi setelah menyelesaikan kursus." },
                  { title: "Komunitas Belajar", desc: "Diskusi dan networking dengan ribuan siswa lainnya." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <CheckCircle2 className="text-brand-600 w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};
