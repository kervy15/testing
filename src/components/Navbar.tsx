import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, BookOpen, GraduationCap, Map, Users, Phone } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Programs', icon: <BookOpen size={18} />, href: '#programs' },
    { name: 'Facilities', icon: <Map size={18} />, href: '#facilities' },
    { name: 'Student Life', icon: <Users size={18} />, href: '#life' },
    { name: 'Virtual Tour', icon: <GraduationCap size={18} />, href: '#tour' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#0047AB] rounded-lg flex items-center justify-center">
               <span className="text-white font-bold text-xl">STI</span>
            </div>
            <div className="hidden sm:block">
              <p className={`font-bold text-sm ${isScrolled ? 'text-[#0047AB]' : 'text-white'}`}>STI COLLEGE</p>
              <p className={`text-[10px] font-medium leading-tight ${isScrolled ? 'text-gray-600' : 'text-gray-100'}`}>MUÑOZ-EDSA</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors hover:text-[#FFD700] flex items-center gap-2 ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#FFD700] text-[#0047AB] px-6 py-2 rounded-full font-bold hover:bg-[#0047AB] hover:text-white transition-all shadow-md active:scale-95"
            >
              Enroll Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={isScrolled ? 'text-gray-700' : 'text-white'}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white overflow-hidden shadow-xl"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-4 text-gray-700 font-medium border-b border-gray-100 hover:bg-gray-50"
                >
                  {link.icon}
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-3">
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full bg-[#0047AB] text-white py-4 rounded-xl font-bold shadow-lg"
                >
                  Apply Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
