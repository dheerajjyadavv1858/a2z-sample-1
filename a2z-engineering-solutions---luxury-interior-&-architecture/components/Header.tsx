
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Home', 'About', 'Services', 'Projects', 'Contact'];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-12 lg:px-20 ${
        isScrolled ? 'bg-luxury-blue py-4 shadow-2xl' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col cursor-pointer group">
          <span className="text-luxury-text text-2xl md:text-3xl font-bold tracking-tighter transition-colors duration-300 group-hover:text-luxury-gold">
            A2Z
          </span>
          <span className="text-luxury-text text-[10px] md:text-xs font-light tracking-[0.2em] uppercase -mt-1 opacity-80">
            Engineering Solutions
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-10">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-luxury-text/80 hover:text-luxury-gold text-sm font-medium tracking-widest uppercase transition-all duration-300 relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Contact info (Desktop) */}
        <div className="hidden md:flex items-center space-x-6 text-luxury-text">
            <a href="tel:+919454452770" className="text-sm font-medium tracking-wide hover:text-luxury-gold transition-colors">
                +91 94544 52770
            </a>
            <div className="h-4 w-[1px] bg-luxury-gold/30"></div>
            <button className="bg-luxury-gold/10 border border-luxury-gold/30 px-5 py-2 text-xs font-semibold uppercase tracking-widest hover:bg-luxury-gold hover:text-luxury-blue transition-all duration-300">
                Inquiry
            </button>
        </div>

        {/* Mobile Menu Toggle (Simplified) */}
        <button className="lg:hidden text-luxury-gold flex flex-col space-y-1.5 p-2">
            <span className="w-6 h-0.5 bg-current"></span>
            <span className="w-6 h-0.5 bg-current"></span>
            <span className="w-4 h-0.5 bg-current self-end"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;
