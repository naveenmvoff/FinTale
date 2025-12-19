import React, { useState, useEffect } from 'react';
import Button from './ui/Button';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-blue rounded-lg flex items-center justify-center text-white font-bold font-display">F</div>
            <span className={`font-display font-bold text-2xl ${scrolled ? 'text-brand-dark' : 'text-brand-dark'}`}>FinTale</span>
        </div>
        
        <div className="flex items-center gap-4">
            <a href="#video-demo" className="hidden md:block text-slate-600 hover:text-brand-blue font-medium text-sm transition-colors">
                How It Works
            </a>
            <Button href="#join" variant={scrolled ? 'primary' : 'outline'} className="px-5 py-2 text-sm">
                Get Early Access
            </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;