import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Star, ShieldCheck, Clock, Zap, Droplets } from 'lucide-react';

const About = () => {
  const stats = [
    { label: "Established", value: "1989" },
    { label: "Plumbers", value: "45+" },
    { label: "Projects", value: "50k+" },
    { label: "Rating", value: "4.9/5" }
  ];

  return (
    <div className="pt-32">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-20">
           <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="lg:w-1/2"
           >
              <span className="text-brand-blue font-bold tracking-widest uppercase text-sm block mb-4">Legacy of Excellence</span>
              <h1 className="text-5xl md:text-6xl font-bold mb-8 font-display italic">Gauteng's Plumbing Authority Since 1989</h1>
              <p className="text-xl text-zinc-600 mb-8 leading-relaxed">
                For over three decades, Alpha Plumbing has been the backbone of reliable service in Johannesburg and Pretoria. What started as a small emergency response team has grown into Gauteng's most trusted plumbing enterprise.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                {stats.map((stat, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                  >
                    <p className="text-4xl font-bold text-brand-blue mb-1">{stat.value}</p>
                    <p className="text-zinc-500 font-medium uppercase tracking-wider text-xs">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
           </motion.div>
           <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="lg:w-1/2 relative"
           >
             <div className="rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10">
               <img 
                src="https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=1000" 
                alt="Plumbing Team" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
               />
             </div>
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl -z-10"></div>
             <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-accent rounded-full blur-3xl -z-10"></div>
           </motion.div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl mb-6 font-display"
          >
            The Alpha Advantage
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-lg max-w-2xl mx-auto"
          >
            Why homeowners and businesses across South Africa choose us first.
          </motion.p>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {[
             { icon: <Clock />, title: "35+ Years", desc: "Decades of deep local knowledge and engineering expertise." },
             { icon: <ShieldCheck />, title: "Fully Certified", desc: "PIRB and IOPSA registered for absolute peace of mind." },
             { icon: <Zap />, title: "Rapid Response", desc: "Strategically dispatched teams for under-30-min response." },
             { icon: <Droplets />, title: "Advanced Tools", desc: "CCTV, thermal detection, and hydro-jetting capabilities." }
           ].map((item, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               whileHover={{ y: -10 }}
               className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center"
             >
                <div className="bg-brand-accent w-16 h-16 rounded-full flex items-center justify-center text-brand-blue mx-auto mb-6">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
                </div>
                <h3 className="text-xl mb-3 font-bold">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
             </motion.div>
           ))}
        </div>
      </section>

      <section className="py-24 bg-brand-dark text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl mb-8 font-display text-white">Our Commitment</h2>
            <p className="text-xl text-zinc-300 leading-relaxed mb-12">
              "We believe that plumbing is the lifeblood of any building. Our mission is to provide precision engineering combined with extraordinary customer service 24 hours a day. We don't just fix pipes; we ensure your safety and comfort."
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-blue-400" />
                    <span>No Callout Fees</span>
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-blue-400" />
                    <span>Guaranteed Workmanship</span>
                </div>
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-blue-400" />
                    <span>Upfront Transparent Pricing</span>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default About;
