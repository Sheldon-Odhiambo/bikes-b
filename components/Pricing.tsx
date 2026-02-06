
import React from 'react';
import { PRICING, BUSINESS_INFO } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-brand-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-brand-500 font-bold text-xs tracking-widest uppercase mb-4 block">Fair & Flexible</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Simple Pricing</h2>
          <p className="text-brand-600 max-w-lg mx-auto font-medium italic opacity-70">
            "{BUSINESS_INFO.idRequirement}"
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {PRICING.map((plan, idx) => (
            <div 
              key={idx} 
              className={`relative overflow-hidden p-10 md:p-12 rounded-[2.5rem] border transition-all hover:shadow-xl flex flex-col h-full bg-white
                ${idx === 0 ? 'border-brand-300 shadow-brand-100' : 'border-brand-100 shadow-sm'}`}
            >
              <div className="mb-10">
                <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-3xl font-bold tracking-tight ${idx === 0 ? 'text-brand-500' : 'text-gray-900'}`}>
                    {plan.class}
                    </h3>
                    {idx === 0 && <span className="bg-brand-100 text-brand-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">Recommended</span>}
                </div>
                <p className="text-brand-600 font-medium text-sm">
                  {plan.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-10">
                <div className="bg-brand-50 p-6 rounded-3xl text-center">
                   <p className="text-brand-400 text-[10px] font-bold uppercase mb-1">Daily</p>
                   <p className="text-2xl font-bold text-gray-900">{plan.dailyRate}</p>
                </div>
                <div className="bg-brand-50 p-6 rounded-3xl text-center">
                   <p className="text-brand-400 text-[10px] font-bold uppercase mb-1">Hourly</p>
                   <p className="text-2xl font-bold text-gray-900">{plan.hourlyRate}</p>
                </div>
              </div>

              <ul className="flex-grow space-y-4 mb-10">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center text-gray-600 text-sm">
                    <i className="fas fa-check-circle text-brand-400 mr-3"></i>
                    <span className="font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => document.getElementById('book')?.scrollIntoView({behavior: 'smooth'})}
                className={`w-full py-4 rounded-2xl font-bold text-lg transition shadow-md active:scale-95
                  ${idx === 0 ? 'bg-brand-500 text-white hover:bg-brand-600' : 'bg-brand-100 text-brand-700 hover:bg-brand-200'}`}
              >
                Book {plan.class}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
