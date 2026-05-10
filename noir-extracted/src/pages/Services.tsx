import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Settings, Flame, Search, Wrench, Camera, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmergencyCTA from '../components/EmergencyCTA';

const Services = () => {
  const services = [
    { icon: <Droplets />, title: "Emergency Plumbing", desc: "Burst pipes, major leaks, and flooding handled instantly with our 24/7 rapid response vehicles." },
    { icon: <Settings />, title: "Blocked Drains", desc: "Professional hydro-jetting and drain clearing services for residential and commercial blockages." },
    { icon: <Flame />, title: "Geyser Repair & Install", desc: "Expert geyser installation, repairs & SANS-compliant maintenance for all major brands." },
    { icon: <Search />, title: "Advanced Leak Detection", desc: "Acoustic & thermal leak locating technology to find hidden leaks without damaging your property." },
    { icon: <Wrench />, title: "Sewer Line repairs", desc: "Full sewer line replacement, rehabilitation, and excavation services by certified specialists." },
    { icon: <Camera />, title: "CCTV Drain Inspection", desc: "High-resolution camera inspections to identify recurring structural issues deep within your pipes." },
    { icon: <Droplets />, title: "Water Reticulation", desc: "Design and installation of complete water systems for new developments and estate upgrades." },
    { icon: <Flame />, title: "Heat Pumps", desc: "Energy-efficient hot water solutions to reduce your electricity costs by up to 70%." },
    { icon: <Settings />, title: "Septic Tanks", desc: "Professional septic tank installation and maintenance services for off-grid properties." },
  ];

  return (
    <div className="pt-32">
      <section className="py-20 bg-brand-blue text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6 font-display"
          >
            Our Plumbing Services
          </motion.h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            From basic repairs to complex engineering solutions, Alpha Plumbing is Gauteng's first choice for professional workmanship.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="bg-brand-accent w-16 h-16 rounded-2xl flex items-center justify-center text-brand-blue mb-8 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                {React.cloneElement(service.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-2xl mb-4">{service.title}</h3>
              <p className="text-zinc-500 mb-8 leading-relaxed">{service.desc}</p>
              <Link 
                to="/contact" 
                className="flex items-center gap-2 text-brand-blue font-bold group-hover:gap-3 transition-all"
              >
                Book Service <ArrowRight size={18} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <EmergencyCTA />
    </div>
  );
};

export default Services;
