import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-page-bg/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <button 
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="text-brand-primary font-bold text-2xl tracking-tight">
              VM
            </div>
            <div className="hidden sm:block">
              <div className="text-white font-semibold text-lg leading-tight">
                Projekty & Stavby
              </div>
              <div className="text-text-secondary text-xs uppercase tracking-wider">
                Brno a okolí
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="nav-link">
              Domů
            </button>
            <button onClick={() => scrollToSection('services')} className="nav-link">
              Služby
            </button>
            <button onClick={() => scrollToSection('why-us')} className="nav-link">
              Proč my
            </button>
            <Button 
              onClick={() => scrollToSection('contact')}
              className="btn-primary"
            >
              Kontakt
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-brand-primary p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-6 space-y-4 border-t border-border-medium">
            <button 
              onClick={() => scrollToSection('home')} 
              className="block w-full text-left nav-link"
            >
              Domů
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="block w-full text-left nav-link"
            >
              Služby
            </button>
            <button 
              onClick={() => scrollToSection('why-us')} 
              className="block w-full text-left nav-link"
            >
              Proč my
            </button>
            <Button 
              onClick={() => scrollToSection('contact')}
              className="btn-primary w-full"
            >
              Kontakt
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};
