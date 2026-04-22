import React from "react";
import { CourseCard } from "../components/CourseCard";
import { courses } from "../data/courses";
import { PageWrapper } from "../components/PageWrapper";
import { Search, Filter } from "lucide-react";
import { CourseCategory } from "../types";

export const Courses: React.FC<{ 
  onSelectCourse: (id: string) => void;
  onViewDetails: (id: string) => void;
}> = ({ onSelectCourse, onViewDetails }) => {
  const [filter, setFilter] = React.useState<CourseCategory | "All">("All");
  const [search, setSearch] = React.useState("");

  const categories: (CourseCategory | "All")[] = [
    "All",
    "Digital Marketing",
    "Influencer",
    "Streamer",
    "Business Analyst",
    "Data Scientist",
    "Startup",
    "Remote Work",
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesFilter = filter === "All" || course.category === filter;
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <PageWrapper>
      <div className="pt-32 pb-20 bg-brand-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-display font-bold text-slate-900 mb-6">
            Katalog Kursus Digital
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Temukan kursus yang tepat untuk meningkatkan skill dan karirmu di dunia digital.
          </p>

          <div className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Cari kursus (misal: Digital Marketing)..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-50 transition-all font-medium"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <select 
                className="pl-12 pr-10 py-4 rounded-2xl bg-white border border-slate-200 outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-50 transition-all font-semibold appearance-none cursor-pointer"
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCourses.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  onSelect={onSelectCourse} 
                  onViewDetails={onViewDetails}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="text-slate-300 w-10 h-10" />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">Tidak ditemukan</h3>
              <p className="text-slate-500">Coba kata kunci atau kategori yang berbeda.</p>
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  );
};
