import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 80; // Approximate navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    } else {
        console.warn(`Section with id "${id}" not found.`);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? 'bg-black/80 backdrop-blur-xl border-zinc-800' 
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 h-20 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
            <span className="font-bold text-xl tracking-tighter text-white">
                Zachary<span className="text-zinc-500">Bautista</span>
            </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-1">
          <button 
            onClick={() => scrollToSection('projects')} 
            className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-zinc-900"
          >
            Projects
          </button>
          <button 
            onClick={() => scrollToSection('stack')} 
            className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-zinc-900"
          >
            Stack
          </button>
          <div className="h-6 w-px bg-zinc-800 mx-4"></div>
          <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=zacharyianbautista@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-colors border border-transparent hover:border-zinc-300"
          >
            Start Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2 hover:bg-zinc-900 rounded-md transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black border-b border-zinc-800 p-0 flex flex-col shadow-2xl animate-in slide-in-from-top-5">
          <button 
            onClick={() => scrollToSection('projects')} 
            className="text-left text-zinc-300 hover:bg-zinc-900 hover:text-white px-6 py-4 border-b border-zinc-900 transition-colors"
          >
            Projects
          </button>
          <button 
            onClick={() => scrollToSection('stack')} 
            className="text-left text-zinc-300 hover:bg-zinc-900 hover:text-white px-6 py-4 border-b border-zinc-900 transition-colors"
          >
            Technology
          </button>
          <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=zacharyianbautista@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="text-left font-medium px-6 py-4 text-white hover:bg-zinc-900 transition-colors"
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;