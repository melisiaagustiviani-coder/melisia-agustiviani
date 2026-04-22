import React from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Courses } from "./pages/Courses";
import { About } from "./pages/About";
import { CourseDetails } from "./pages/CourseDetails";
import { Payment } from "./pages/Payment";
import { Page, Course } from "./types";
import { AnimatePresence } from "motion/react";

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = React.useState<Page>("home");
  const [selectedCourseId, setSelectedCourseId] = React.useState<string | null>(null);

  // Scroll to top on page change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleSelectCourse = (courseId: string) => {
    const course = courses.find((c) => c.id === courseId);
    setSelectedCourseId(courseId);
    if (course && course.price > 0) {
      setCurrentPage("payment");
    } else {
      setCurrentPage("details");
    }
  };

  const handleViewDetails = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentPage("details");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <Home 
            onExplore={() => setCurrentPage("courses")} 
            onSelectCourse={handleSelectCourse} 
            onViewDetails={handleViewDetails}
          />
        );
      case "courses":
        return (
          <Courses 
            onSelectCourse={handleSelectCourse} 
            onViewDetails={handleViewDetails}
          />
        );
      case "ours":
        return <About />;
      case "details":
        return (
          <CourseDetails 
            courseId={selectedCourseId} 
            onEnroll={(course) => {
              if (course.price > 0) {
                setCurrentPage("payment");
              } else {
                alert("Pendaftaran berhasil! Silakan cek dashboard Anda.");
              }
            }}
          />
        );
      case "payment":
        return (
          <Payment 
            courseId={selectedCourseId} 
            onBack={() => setCurrentPage("details")}
            onSuccess={() => {
              alert("Pembayaran berhasil!");
              setCurrentPage("home");
            }}
          />
        );
      default:
        return <Home onExplore={() => setCurrentPage("courses")} onSelectCourse={handleSelectCourse} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-100 selection:text-brand-900">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
};
