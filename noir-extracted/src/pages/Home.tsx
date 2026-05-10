import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageSquare, ChevronRight, ShieldCheck, CheckCircle2, Star, ArrowRight, Droplets, Settings, Flame, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import TrustStrip from '../components/TrustStrip';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=2000" 
          alt="Professional Plumbing Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent md:bg-gradient-to-r md:from-brand-dark/90 md:via-brand-dark/70 md:to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 w-full relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 bg-brand-blue/10 md:bg-white/10 text-brand-blue md:text-brand-accent px-4 py-1.5 rounded-full mb-6 border border-brand-blue/20 md:border-white/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue md:bg-brand-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue md:bg-brand-accent"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest leading-none">Fast Gauteng Dispatch</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 md:text-white mb-6 leading-[1.1] text-balance font-display">
            24/7 Emergency Plumbers in Johannesburg
          </h1>

          <p className="text-lg md:text-xl text-zinc-600 md:text-zinc-300 mb-8 max-w-xl text-balance">
            Fast response times. No after-hours fees. Guaranteed workmanship from Gauteng's most trusted professionals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <Link 
              to="/about" 
              className="flex items-center justify-center gap-2 bg-brand-blue text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all group lg:px-10"
            >
              <Wrench size={22} className="group-hover:rotate-12 transition-transform" />
              <span>About Alpha Plumbing</span>
            </Link>
            <Link 
              to="/contact" 
              className="flex items-center justify-center gap-2 bg-white text-brand-dark border border-gray-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all lg:px-10"
            >
              <span>Request a Quote</span>
              <ChevronRight size={20} />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-6 opacity-80">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-brand-blue md:text-blue-400" size={20} />
              <span className="text-xs font-bold text-zinc-700 md:text-zinc-300 uppercase tracking-widest">PIRB Licensed</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="text-yellow-500 fill-yellow-500" size={20} />
              <span className="text-xs font-bold text-zinc-700 md:text-zinc-300 uppercase tracking-widest">5-Star Experts</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <main>
      <Hero />
      <TrustStrip />

      {/* About Section on Home Page */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <span className="text-brand-blue font-bold tracking-widest uppercase text-sm block mb-4">Legacy of Excellence</span>
            <h2 className="text-4xl md:text-5xl mb-6 font-display italic">Gauteng's Plumbing Authority Since 1989</h2>
            <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
              For over three decades, Alpha Plumbing has been the backbone of reliable service in Johannesburg and Pretoria. What started as a small emergency response team has grown into Gauteng's most trusted plumbing enterprise.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "35+ Years Experience" },
                { label: "PIRB Certified" },
                { label: "No Callout Fees" },
                { label: "24/7 Available" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="text-brand-blue" size={20} />
                  <span className="font-bold text-sm">{item.label}</span>
                </motion.div>
              ))}
            </div>
            <Link to="/about" className="inline-flex items-center gap-2 text-brand-blue font-bold hover:gap-3 transition-all">
              Learn More Our Story <ArrowRight size={20} />
            </Link>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2"
          >
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=1000" 
                alt="Plumbing Team" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Short Services Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
          >
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl mb-4">Our Primary Services</h2>
              <p className="text-zinc-500 text-lg">From emergency repairs to precision installations, we cover all your plumbing needs.</p>
            </div>
            <Link to="/services" className="text-brand-blue font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Services <ArrowRight size={20} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Droplets />, title: "Emergency Repairs", desc: "Burst pipes and major leaks handled with 30-minute response times." },
              { icon: <Settings />, title: "Blocked Drains", desc: "High-pressure hydro-jetting to clear even the most stubborn blockages." },
              { icon: <Flame />, title: "Geyser Services", desc: "Expert geyser repairs, replacements, and solar installations." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="bg-brand-accent w-12 h-12 rounded-lg flex items-center justify-center text-brand-blue mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl mb-3">{service.title}</h3>
                <p className="text-zinc-500 mb-6">{service.desc}</p>
                <Link to="/services" className="text-brand-blue font-bold text-sm uppercase tracking-wider">Learn More</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-24 bg-brand-dark text-white text-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto px-4"
        >
          <div className="mb-8 flex justify-center gap-1">
            {[...Array(5)].map((_, i) => <Star key={i} className="text-yellow-500 fill-yellow-500" size={24} />)}
          </div>
          <p className="text-2xl md:text-3xl italic mb-8">
            "Alpha Plumbing saved our home when a pipe burst at midnight. They were here within 20 minutes and fixed everything perfectly."
          </p>
          <p className="font-bold text-lg">Sipho M. — Sandton</p>
          <Link to="/reviews" className="inline-block mt-10 text-blue-400 font-bold border-b border-blue-400/30 hover:border-blue-400 transition-all">
            Read 2,400+ Other Reviews
          </Link>
        </motion.div>
      </section>

      {/* Quick Location Callout */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="md:w-1/2"
          >
             <h2 className="text-4xl mb-6">Serving All of Gauteng</h2>
             <p className="text-lg text-zinc-600 mb-8">
               From Pretoria East to Johannesburg South, our fleet is strategically positioned for the fastest response times in the industry.
             </p>
             <Link to="/areas" className="bg-brand-blue text-white px-8 py-4 rounded-xl font-bold inline-flex items-center gap-2 hover:scale-105 transition-all">
               Check Your Area <ArrowRight size={20} />
             </Link>
          </motion.div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
             {["Sandton", "Pretoria", "Midrand", "Centurion"].map((city, i) => (
               <motion.div 
                 key={city}
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
                 className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex items-center justify-between"
               >
                 <span className="font-bold">{city}</span>
                 <CheckCircle2 size={18} className="text-green-500" />
               </motion.div>
             ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
