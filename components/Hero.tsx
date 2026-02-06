
import React, { useState, useEffect } from 'react';

const IMAGES = [
  'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&q=80&w=1920',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1920',
  'https://images.unsplash.com/photo-1511994298241-608e28f14f66?auto=format&fit=crop&q=80&w=1920'
];

const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="home" className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        {IMAGES.map((img, i) => (
          <div 
            key={i}
            className={`absolute inset-0 bg-fixed bg-cover bg-center transition-opacity duration-1000 ease-in-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundImage: `url('${img}')` }}
          />
        ))}
        {/* Overlays */}
        <div className="absolute inset-0 bg-black/40 backdrop-brightness-90 z-[1]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-50 z-[2]"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-md text-white px-5 py-2 rounded-full border border-white/30 mb-8">
           <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse"></span>
           <span className="text-xs font-semibold tracking-widest uppercase">The Trail Awaits</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-extrabold text-white leading-[1] mb-8 drop-shadow-sm tracking-tighter">
          Ride The <br />
          <span className="text-brand-200">Wild Side.</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-xl text-brand-50 mb-12 font-light leading-relaxed">
          Premium mountain bike rentals for explorers. Lighter, faster, and built for the terrain of your dreams.
        </p>
        
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center">
          <button 
            onClick={() => document.getElementById('book')?.scrollIntoView({behavior: 'smooth'})}
            className="bg-brand-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-brand-600 transition-all transform hover:-translate-y-1 shadow-2xl shadow-brand-900/40"
          >
            Start Booking
          </button>
          <button 
            onClick={() => document.getElementById('bikes')?.scrollIntoView({behavior: 'smooth'})}
            className="bg-white/10 backdrop-blur-sm text-white border border-white/40 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
          >
            Explore Fleet
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
