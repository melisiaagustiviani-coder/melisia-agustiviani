import React from "react";
import { PageWrapper } from "../components/PageWrapper";
import { courses } from "../data/courses";
import { Course } from "../types";
import { formatRupiah } from "../lib/utils";
import { CheckCircle2, Star, Users, Clock, ArrowRight, ShieldCheck, Award } from "lucide-react";

interface CourseDetailsProps {
  courseId: string | null;
  onEnroll: (course: Course) => void;
}

export const CourseDetails: React.FC<CourseDetailsProps> = ({ courseId, onEnroll }) => {
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <PageWrapper>
        <div className="pt-32 pb-20 text-center">
          <h2 className="text-2xl font-bold">Kursus tidak ditemukan</h2>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="pt-32 pb-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column: Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <span className="bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
                  {course.category}
                </span>
                <h1 className="text-4xl lg:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
                  {course.title}
                </h1>
                <p className="text-xl text-slate-600 leading-relaxed">
                  {course.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-8 py-6 border-y border-slate-200">
                <div className="flex items-center gap-2">
                  <Star className="text-amber-400 w-5 h-5 fill-current" />
                  <span className="font-bold">{course.rating}</span>
                  <span className="text-slate-400">(450 ulasan)</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Users className="w-5 h-5 text-brand-600" />
                  <span className="font-medium">{course.students} Siswa terdaftar</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Clock className="w-5 h-5 text-brand-600" />
                  <span className="font-medium">Total 24 Jam materi</span>
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-display font-bold text-slate-900">Apa yang akan Anda pelajari?</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    "Strategi fundamental yang teruji",
                    "Studi kasus nyata dari industri",
                    "Tools dan software pendukung",
                    "Membangun portofolio profesional",
                    "Sertifikasi setelah lulus",
                    "Akses komunitas seumur hidup"
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <CheckCircle2 className="text-green-500 w-5 h-5 shrink-0" />
                      <span className="text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Instruktur Kursus</h2>
                <div className="flex items-center gap-6">
                  <img 
                    src={`https://i.pravatar.cc/150?u=${course.instructor}`} 
                    className="w-20 h-20 rounded-2xl object-cover"
                    alt={course.instructor}
                  />
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{course.instructor}</h3>
                    <p className="text-brand-600 font-medium mb-2">Senior Expert in {course.category}</p>
                    <p className="text-slate-500 text-sm">Berpengalaman lebih dari 8 tahun di bidangnya dan telah melatih ribuan profesional.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: CTA Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-white rounded-3xl border border-slate-100 shadow-2xl p-8 space-y-6">
                <div className="aspect-video rounded-2xl overflow-hidden mb-6">
                   <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-3xl font-display font-bold text-slate-900">
                    {course.price === 0 ? "Gratis" : formatRupiah(course.price)}
                  </div>
                  {course.price > 0 && (
                    <div className="text-sm text-slate-400 line-through">
                      {formatRupiah(course.price * 1.5)}
                    </div>
                  )}
                </div>

                <button 
                  onClick={() => onEnroll(course)}
                  className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-brand-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-brand-100"
                >
                  Daftar Sekarang <ArrowRight className="w-5 h-5" />
                </button>

                <p className="text-xs text-center text-slate-400">
                  Jaminan 30 hari uang kembali jika materi tidak sesuai.
                </p>

                <div className="space-y-4 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
                    <ShieldCheck className="w-5 h-5 text-brand-600" />
                    Akses Seumur Hidup
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
                    <Award className="w-5 h-5 text-brand-600" />
                    Sertifikat Penyelesaian
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};
