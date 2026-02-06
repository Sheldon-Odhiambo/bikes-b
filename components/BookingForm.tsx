
import React, { useState } from 'react';
import { BikeClass, BookingType, BookingFormData } from '../types';
import { BUSINESS_INFO } from '../constants';

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    bikeClass: BikeClass.SECOND_CLASS,
    duration: '',
    bookingType: BookingType.PICKUP,
    address: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*Transit Daily Hire Request*%0A` +
      `----------------------------%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Class:* ${formData.bikeClass}%0A` +
      `*Duration:* ${formData.duration}%0A` +
      `*Type:* ${formData.bookingType}%0A` +
      (formData.address ? `*Address:* ${formData.address}%0A` : '') +
      (formData.notes ? `*Notes:* ${formData.notes}%0A` : '') +
      `----------------------------%0A` +
      `I am ready with my valid ID!`;

    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(166,123,91,0.15)] border border-brand-100 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 opacity-[0.03] rotate-12">
         <i className="fas fa-bicycle text-[15rem] text-brand-900"></i>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <label className="block text-xs font-black text-brand-400 uppercase tracking-[0.2em] mb-4 ml-1">Full Name</label>
            <input 
              required
              type="text" 
              placeholder="Your name here"
              className="w-full px-7 py-5 bg-brand-50/50 border-2 border-transparent rounded-2xl focus:border-brand-300 focus:bg-white focus:outline-none transition-all font-bold text-gray-800 placeholder-brand-200"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs font-black text-brand-400 uppercase tracking-[0.2em] mb-4 ml-1">Phone Number</label>
            <input 
              required
              type="tel" 
              placeholder="07XX-XXX-XXX"
              className="w-full px-7 py-5 bg-brand-50/50 border-2 border-transparent rounded-2xl focus:border-brand-300 focus:bg-white focus:outline-none transition-all font-bold text-gray-800 placeholder-brand-200"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <label className="block text-xs font-black text-brand-400 uppercase tracking-[0.2em] mb-4 ml-1">Bike Class</label>
            <select 
              className="w-full px-7 py-5 bg-brand-50/50 border-2 border-transparent rounded-2xl focus:border-brand-300 focus:bg-white focus:outline-none transition-all font-bold text-gray-800 appearance-none cursor-pointer"
              value={formData.bikeClass}
              onChange={(e) => setFormData({...formData, bikeClass: e.target.value as BikeClass})}
            >
              <option value={BikeClass.FIRST_CLASS}>1st Class (High-end)</option>
              <option value={BikeClass.SECOND_CLASS}>2nd Class (Standard)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-black text-brand-400 uppercase tracking-[0.2em] mb-4 ml-1">Hire Duration</label>
            <input 
              required
              type="text" 
              placeholder="e.g. 5 hours or 3 days"
              className="w-full px-7 py-5 bg-brand-50/50 border-2 border-transparent rounded-2xl focus:border-brand-300 focus:bg-white focus:outline-none transition-all font-bold text-gray-800 placeholder-brand-200"
              value={formData.duration}
              onChange={(e) => setFormData({...formData, duration: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-black text-brand-400 uppercase tracking-[0.2em] mb-4 ml-1">How will you get it?</label>
          <div className="grid grid-cols-2 gap-6">
            <button 
              type="button"
              onClick={() => setFormData({...formData, bookingType: BookingType.PICKUP})}
              className={`py-5 rounded-2xl border-2 font-black transition-all transform active:scale-95 ${formData.bookingType === BookingType.PICKUP ? 'border-brand-500 bg-brand-500 text-white shadow-lg shadow-brand-100' : 'border-brand-100 bg-brand-50 text-brand-400 hover:border-brand-200'}`}
            >
              <i className="fas fa-store-alt mr-2"></i> I'll Pickup
            </button>
            <button 
              type="button"
              onClick={() => setFormData({...formData, bookingType: BookingType.DELIVERY})}
              className={`py-5 rounded-2xl border-2 font-black transition-all transform active:scale-95 ${formData.bookingType === BookingType.DELIVERY ? 'border-brand-500 bg-brand-500 text-white shadow-lg shadow-brand-100' : 'border-brand-100 bg-brand-50 text-brand-400 hover:border-brand-200'}`}
            >
              <i className="fas fa-map-pin mr-2"></i> Deliver Me
            </button>
          </div>
        </div>

        {formData.bookingType === BookingType.DELIVERY && (
          <div className="animate-in slide-in-from-top duration-300">
            <label className="block text-xs font-black text-brand-400 uppercase tracking-[0.2em] mb-4 ml-1">Delivery Address</label>
            <textarea 
              required
              placeholder="Describe your location accurately..."
              className="w-full px-7 py-5 bg-brand-50/50 border-2 border-transparent rounded-2xl focus:border-brand-300 focus:bg-white focus:outline-none transition-all font-bold text-gray-800 h-28 placeholder-brand-200"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
            ></textarea>
          </div>
        )}

        <div>
          <label className="block text-xs font-black text-brand-400 uppercase tracking-[0.2em] mb-4 ml-1">Anything Else?</label>
          <textarea 
            placeholder="Additional requirements..."
            className="w-full px-7 py-5 bg-brand-50/50 border-2 border-transparent rounded-2xl focus:border-brand-300 focus:bg-white focus:outline-none transition-all font-bold text-gray-800 h-28 placeholder-brand-200"
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full bg-[#25D366] text-white py-6 rounded-3xl font-black text-2xl hover:brightness-110 transition transform hover:-translate-y-1 shadow-2xl shadow-green-100 flex items-center justify-center tracking-tight"
        >
          <i className="fab fa-whatsapp mr-4 text-3xl"></i>
          ORDER NOW
        </button>
        <p className="text-center text-[10px] text-brand-400 font-black tracking-[0.3em] uppercase">
          Ride First • Pay Later • Stay Adventurous
        </p>
      </form>
    </div>
  );
};

export default BookingForm;
