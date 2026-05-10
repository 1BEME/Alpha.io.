import React from 'react';
import { Droplets, Wrench, MapPin, Star } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-brand-blue p-2 rounded-lg">
              <Droplets className="text-white w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl uppercase tracking-tighter">Alpha Plumbing</span>
          </div>
          <p className="text-zinc-400 mb-6 italic">"Gauteng's premier plumbing service for residential and commercial excellence since 1989."</p>
          <div className="flex gap-4">
             {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue transition-colors cursor-pointer border border-white/10"></div>)}
          </div>
        </div>

        <div>
           <h4 className="text-lg font-bold mb-8 flex items-center gap-2">
             <Wrench size={18} className="text-brand-blue" />
             Services
           </h4>
           <ul className="space-y-4 text-zinc-400">
             {["Emergency Leak Repairs", "Geyser Replacement", "Blocked Drain Clearing", "Leak Detection", "Solar Geyser Installation"].map(item => (
               <li key={item} className="hover:text-white transition-colors"><a href="#">{item}</a></li>
             ))}
           </ul>
        </div>

        <div>
           <h4 className="text-lg font-bold mb-8 flex items-center gap-2">
             <MapPin size={18} className="text-brand-blue" />
             Location
           </h4>
           <p className="text-zinc-400 mb-4">Johannesburg & Pretoria Central Regional Dispatch Units</p>
           <p className="text-zinc-200 font-bold mb-2">Available 24/7</p>
           <p className="text-zinc-400">Including Weekends & Public Holidays</p>
        </div>

        <div>
           <h4 className="text-lg font-bold mb-8 flex items-center gap-2">
             <Star size={18} className="text-brand-blue" />
             Certification
           </h4>
           <div className="space-y-4">
             <div className="bg-white/5 p-4 rounded-xl border border-white/10">
               <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">PIRB Licensed</p>
               <p className="font-bold text-sm">PR-PLUMB-552940</p>
             </div>
             <div className="bg-white/5 p-4 rounded-xl border border-white/10">
               <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">IOPSA Registered</p>
               <p className="font-bold text-sm">Reg. #88931</p>
             </div>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-10 border-t border-white/5 text-center text-sm text-zinc-600">
        <p>© {new Date().getFullYear()} Alpha Plumbing (Pty) Ltd. Built for conversion-first excellence.</p>
      </div>
    </footer>
  );
};

export default Footer;
