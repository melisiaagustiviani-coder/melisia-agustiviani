import React from "react";
import { Course } from "../types";
import { formatRupiah } from "../lib/utils";
import { Star, Users, Clock } from "lucide-react";
import { motion } from "motion/react";

interface CourseCardProps {
  course: Course;
  onSelect?: (id: string) => void;
  onViewDetails?: (id: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelect, onViewDetails }) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      onClick={() => onViewDetails?.(course.id)}
      className="bg-white rounded-2xl border border-slate-100 overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full cursor-pointer"
    >
      <div className="relative aspect-video overflow-hidden shrink-0">
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-brand-600 border border-brand-100 uppercase tracking-wider">
            {course.category}
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-1 text-amber-400 mb-2">
          <Star className="w-4 h-4 fill-current" />
          <span className="text-sm font-bold text-slate-700">{course.rating}</span>
          <span className="text-sm text-slate-400 font-normal">({course.students} Siswa)</span>
        </div>
        
        <h3 className="text-xl font-display font-bold text-slate-900 mb-2 line-clamp-1 group-hover:text-brand-600 transition-colors">
          {course.title}
        </h3>
        
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-slate-50 mt-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-brand-50 flex items-center justify-center">
              <Users className="w-4 h-4 text-brand-600" />
            </div>
            <span className="text-sm font-medium text-slate-600">{course.instructor}</span>
          </div>
          <div className="text-right">
            {course.price === 0 ? (
              <span className="text-green-600 font-bold">Gratis</span>
            ) : (
              <span className="text-brand-600 font-bold">{formatRupiah(course.price)}</span>
            )}
          </div>
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.(course.id);
          }}
          className="w-full mt-4 bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors active:scale-[0.98]"
        >
          Daftar Sekarang
        </button>
      </div>
    </motion.div>
  );
};
