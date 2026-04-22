import React from "react";
import { Page } from "../types";
import { BookOpen, Menu, X } from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems: { label: string; id: Page }[] = [
    { label: "Beranda", id: "home" },
    { label: "Kursus", id: "courses" },
    { label: "Tentang Kami", id: "ours" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setCurrentPage("home")}
            id="logo-container"
          >
            <div className="bg-brand-600 p-2 rounded-lg">
              <BookOpen className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight text-slate-900">
              DigiLearn<span className="text-brand-600">ID</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-brand-600",
                  currentPage === item.id ? "text-brand-600" : "text-slate-600"
                )}
                id={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <button className="bg-brand-600 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-brand-700 transition-all shadow-lg shadow-brand-200">
              Mulai Belajar
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 p-2"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
            id="mobile-menu"
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "block w-full text-left text-lg font-medium py-2",
                    currentPage === item.id ? "text-brand-600" : "text-slate-600"
                  )}
                >
                  {item.label}
                </button>
              ))}
              <button className="w-full bg-brand-600 text-white px-6 py-4 rounded-xl text-lg font-semibold">
                Mulai Belajar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
