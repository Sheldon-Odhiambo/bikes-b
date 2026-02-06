
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-700 text-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center mb-8">
               <div className="bg-white text-brand-700 p-2.5 rounded-xl mr-4 shadow-lg">
                 <i className="fas fa-bicycle text-2xl"></i>
               </div>
               <span className="text-3xl font-display font-black tracking-tight italic uppercase">Transit Daily</span>
            </div>
            <p className="text-brand-100 max-w-sm mb-10 text-lg font-medium leading-relaxed">
              Your gateway to adventure. We provide top-tier mountain bikes and exceptional service to make your ride unforgettable.
            </p>
            <div className="flex space-x-5">
              <a href={`https://instagram.com/${BUSINESS_INFO.instagram}`} target="_blank" rel="noreferrer" className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center hover:bg-white hover:text-brand-700 transition-all transform hover:-translate-y-1">
                <i className="fab fa-instagram text-2xl"></i>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center hover:bg-white hover:text-brand-700 transition-all transform hover:-translate-y-1">
                <i className="fab fa-facebook-f text-2xl"></i>
              </a>
              <a href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`} className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all transform hover:-translate-y-1">
                <i className="fab fa-whatsapp text-2xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-display font-bold mb-8 text-brand-200 uppercase tracking-widest">Navigation</h4>
            <ul className="space-y-5 text-brand-50 font-bold">
              <li><button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-white transition-colors">Back to Top</button></li>
              <li><button onClick={() => document.getElementById('pricing')?.scrollIntoView({behavior: 'smooth'})} className="hover:text-white transition-colors">The Fleet</button></li>
              <li><button onClick={() => document.getElementById('book')?.scrollIntoView({behavior: 'smooth'})} className="hover:text-white transition-colors">Start Booking</button></li>
              <li><button onClick={() => document.getElementById('location')?.scrollIntoView({behavior: 'smooth'})} className="hover:text-white transition-colors">Our Location</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-display font-bold mb-8 text-brand-200 uppercase tracking-widest">Contact</h4>
            <ul className="space-y-6 text-brand-50">
              <li className="flex items-start">
                <i className="fas fa-phone-alt mt-1.5 mr-4 text-brand-300"></i>
                <span className="font-bold text-lg">{BUSINESS_INFO.phone}</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-location-arrow mt-1.5 mr-4 text-brand-300"></i>
                <span className="font-bold">{BUSINESS_INFO.location}</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-shield-alt mt-1.5 mr-4 text-brand-300"></i>
                <span className="font-medium opacity-80">Valid ID always required for rentals</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-24 pt-10 border-t border-white/10 text-center text-brand-200 text-sm font-bold tracking-widest">
          <p>© {new Date().getFullYear()} TRANSIT DAILY. CRAFTED FOR ADVENTURE.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
