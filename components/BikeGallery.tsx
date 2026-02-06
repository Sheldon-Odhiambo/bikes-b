
import React from 'react';
import { BIKE_GALLERY } from '../constants';

const BikeGallery: React.FC = () => {
  // We use CSS columns for the "Pinterest" masonry effect which works beautifully on all screen sizes
  return (
    <section id="bikes" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Our Fleet</h2>
          <div className="w-16 h-1.5 bg-brand-500 rounded-full mb-8 md:mx-0 mx-auto"></div>
          <p className="text-lg text-brand-600 font-medium max-w-2xl leading-relaxed">
            Every machine in our collection is hand-picked for performance. Browse through our fleet and find your perfect ride.
          </p>
        </div>

        {/* Pinterest Style Layout using CSS Columns */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 md:gap-6 lg:gap-8">
          {BIKE_GALLERY.map((bike, index) => (
            <div 
              key={bike.id} 
              className="break-inside-avoid mb-6 md:mb-8 group relative"
            >
              <div className={`relative overflow-hidden rounded-2xl md:rounded-3xl shadow-sm group-hover:shadow-2xl transition-all duration-500 border border-brand-50
                ${index % 3 === 0 ? 'aspect-[3/4]' : index % 2 === 0 ? 'aspect-square' : 'aspect-[4/5]'}`}>
                
                <img 
                  src={bike.image} 
                  alt={bike.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Labels */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] md:text-[10px] font-bold tracking-widest text-brand-600 uppercase shadow-sm">
                  {bike.class}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 md:p-6">
                   <button 
                     onClick={() => document.getElementById('book')?.scrollIntoView({behavior: 'smooth'})}
                     className="w-full bg-white text-brand-600 py-3 rounded-xl font-bold text-xs md:text-sm shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform"
                   >
                     Hire This Ride
                   </button>
                </div>
              </div>

              <div className="mt-3 px-1">
                <h4 className="text-base md:text-lg font-bold text-gray-900 leading-tight">{bike.name}</h4>
                <p className="text-brand-400 font-semibold text-[10px] md:text-xs uppercase tracking-wider mt-1">{bike.specs}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BikeGallery;
