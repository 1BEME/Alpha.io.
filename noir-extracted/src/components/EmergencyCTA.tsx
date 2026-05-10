import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const EmergencyCTA = () => {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-brand-blue rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white text-balance">Plumbing Emergency Right Now?</h2>
            <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-2xl mx-auto">
              Our technicians are on standby and ready to assist you. Don't wait for the damage to get worse.
            </p>
            <div className="flex justify-center">
              <Link 
                to="/contact"
                className="bg-white text-brand-blue px-12 py-6 rounded-2xl font-black text-2xl flex items-center justify-center gap-4 shadow-2xl hover:scale-105 transition-transform"
              >
                <ChevronRight size={36} />
                REQUEST EMERGENCY QUOTE
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencyCTA;
