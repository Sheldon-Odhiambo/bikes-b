
import React, { useState } from 'react';
import { BUSINESS_INFO } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-brand-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
               <div className="bg-brand-500 text-white w-10 h-10 rounded-xl flex items-center justify-center mr-3 shadow-lg group-hover:rotate-12 transition-transform">
                 <i className="fas fa-bicycle"></i>
               </div>
               <span className="text-xl font-bold text-gray-900 tracking-tight">TRANSIT <span className="text-brand-500 font-light">DAILY</span></span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            {['Home', 'Pricing', 'Bikes', 'Location'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())} 
                className="text-sm text-gray-500 hover:text-brand-500 font-medium tracking-wide transition-colors uppercase"
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('book')} 
              className="bg-brand-500 text-white px-7 py-2.5 rounded-full font-bold text-sm hover:bg-brand-600 transition-all shadow-md transform hover:scale-105"
            >
              HIRE NOW
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-brand-500 transition-colors"
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pt-4 pb-8 border-t border-brand-50 space-y-4 shadow-2xl">
          {['Home', 'Pricing', 'Bikes', 'Location'].map((item) => (
            <button 
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())} 
              className="block w-full text-left py-3 text-gray-600 font-semibold tracking-wide"
            >
              {item.toUpperCase()}
            </button>
          ))}
          <button 
            onClick={() => scrollToSection('book')} 
            className="block w-full text-center bg-brand-500 text-white py-4 rounded-2xl font-bold shadow-lg mt-4"
          >
            HIRE NOW
          </button>
        </div>
      )}
    </nav>
  );
};

export default Header;
