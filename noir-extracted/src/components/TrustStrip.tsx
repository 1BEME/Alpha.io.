import React from 'react';
import { Clock, Zap, Droplets, ShieldCheck } from 'lucide-react';

const TrustStrip = () => {
  const items = [
    { icon: <Clock />, label: "35+ Years Experience" },
    { icon: <Zap />, label: "Rapid Response 24/7" },
    { icon: <Droplets />, label: "No Callout Fees" },
    { icon: <ShieldCheck />, label: "Service Guaranteed" }
  ];

  return (
    <div className="bg-brand-blue py-8 relative z-20 -mt-10 md:-mt-20 max-w-6xl mx-auto rounded-2xl shadow-2xl flex flex-wrap justify-center gap-8 md:gap-16 px-6">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3 text-white">
          <div className="p-2 bg-white/10 rounded-lg">
            {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
          </div>
          <span className="font-bold text-sm md:text-base tracking-tight">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default TrustStrip;
