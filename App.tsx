
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import BikeGallery from './components/BikeGallery';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-brand-50 flex flex-col items-center justify-center z-[100] overflow-hidden">
        <div className="w-full max-w-xs relative">
          {/* Road line */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-200 rounded-full"></div>
          
          {/* Moving cyclist */}
          <div className="flex flex-col items-center animate-cycle-across absolute bottom-1 left-0">
             <i className="fas fa-bicycle text-brand-500 text-4xl animate-bounce-slow"></i>
          </div>
        </div>
        
        <div className="mt-12 text-center animate-pulse">
          <h1 className="text-xl font-black text-gray-800 tracking-tighter uppercase">TRANSIT DAILY</h1>
          <p className="text-brand-400 font-bold text-[10px] tracking-[0.4em] uppercase mt-2">Preparing your trail...</p>
        </div>

        <style>{`
          @keyframes cycle-across {
            0% { left: -20%; }
            100% { left: 110%; }
          }
          .animate-cycle-across {
            animation: cycle-across 2.5s linear infinite;
          }
          .animate-bounce-slow {
            animation: bounce 1s infinite;
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-200 selection:text-brand-800 animate-in fade-in duration-700">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Pricing />
        <BikeGallery />
        
        <section id="book" className="py-32 bg-brand-100/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block bg-brand-500 text-white px-6 py-1.5 rounded-full text-xs font-black tracking-widest uppercase mb-6 shadow-lg shadow-brand-100">
                Direct Booking
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">SECURE YOUR RIDE</h2>
              <p className="text-lg text-brand-600 font-medium max-w-xl mx-auto">
                Fill in the quick form below and we'll confirm your reservation instantly via WhatsApp.
              </p>
            </div>
            <BookingForm />
          </div>
        </section>
        
        <section id="location" className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                <div>
                   <h2 className="text-4xl md:text-5xl font-black mb-8 tracking-tighter">OUR HOME BASE</h2>
                   <p className="text-lg text-brand-600 mb-12 font-medium leading-relaxed">
                      Drop by the Ecosuites, just a short sprint from the Olekasasi Police Post. See the bikes in person, chat with our crew, and pick your favorite ride.
                   </p>
                   <div className="space-y-6">
                      <div className="group flex items-center p-6 bg-brand-50 rounded-[2rem] border border-brand-100 transition-all hover:border-brand-300">
                         <div className="bg-brand-500 text-white p-4 rounded-xl mr-6 shadow-lg shadow-brand-100">
                            <i className="fas fa-map-marked-alt text-lg"></i>
                         </div>
                         <div>
                            <h4 className="font-bold text-lg text-gray-900">Address</h4>
                            <p className="text-brand-600 font-semibold">Ecosuites, 500m from Police Post</p>
                         </div>
                      </div>
                      <div className="group flex items-center p-6 bg-brand-50 rounded-[2rem] border border-brand-100 transition-all hover:border-brand-300">
                         <div className="bg-brand-500 text-white p-4 rounded-xl mr-6 shadow-lg shadow-brand-100">
                            <i className="fas fa-calendar-day text-lg"></i>
                         </div>
                         <div>
                            <h4 className="font-bold text-lg text-gray-900">Riding Hours</h4>
                            <p className="text-brand-600 font-semibold">7:00 AM - 7:00 PM Daily</p>
                         </div>
                      </div>
                   </div>
                </div>
                <div className="relative h-[500px] rounded-[3rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(166,123,91,0.25)]">
                   <img 
                      src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=800" 
                      alt="Transit Daily Base" 
                      className="w-full h-full object-cover"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 via-transparent to-transparent flex items-end p-12">
                      <a 
                        href="https://www.google.com/maps/search/Olekasasi+Police+Post" 
                        target="_blank" 
                        rel="noreferrer"
                        className="bg-white text-brand-700 px-10 py-5 rounded-2xl font-black text-lg hover:bg-brand-500 hover:text-white transition-all shadow-2xl transform hover:scale-105 active:scale-95"
                      >
                         <i className="fas fa-location-arrow mr-3"></i> GET DIRECTIONS
                      </a>
                   </div>
                </div>
             </div>
          </div>
        </section>
      </main>
      <Footer />
      
      <a 
        href="https://wa.me/254711775802" 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-10 right-10 bg-[#25D366] text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl hover:brightness-110 transition-all z-50 transform hover:scale-110 active:scale-95 md:w-20 md:h-20"
      >
        <i className="fab fa-whatsapp text-3xl md:text-4xl"></i>
      </a>
    </div>
  );
};

export default App;
