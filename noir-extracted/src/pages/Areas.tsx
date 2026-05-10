import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, CheckCircle2, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Areas = () => {
    const joburgAreas = [
        "Sandton", "Randburg", "Midrand", "Fourways", "Rosebank", "Bedfordview", 
        "Bryanston", "Edenvale", "Soweto North", "Woodmead", "Northcliff", "Parktown"
    ];

    const pretoriaAreas = [
        "Centurion", "Brooklyn", "Menlyn", "Waterkloof", "Lynnwood", "Faerie Glen",
        "Pretoria East", "Silver Lakes", "Garsfontein", "Moreleta Park", "Annlin", "Montana"
    ];

    return (
        <div className="pt-32">
            <section className="py-24 bg-brand-accent">
                <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <motion.h1 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-5xl md:text-6xl font-bold mb-8 font-display italic leading-tight"
                        >
                            Fast Local Service Across Gauteng
                        </motion.h1>
                        <p className="text-xl text-zinc-600 mb-10 leading-relaxed">
                            With dispatch units strategically positioned throughout Johannesburg and Pretoria, we guarantee rapid response times no matter where you are.
                        </p>
                        <div className="flex flex-wrap gap-6 mb-12">
                            <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-2xl shadow-sm border border-gray-100">
                                <Clock className="text-brand-blue" />
                                <span className="font-bold">24/7 Mobile Dispatch</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-2xl shadow-sm border border-gray-100">
                                <CheckCircle2 className="text-green-500" />
                                <span className="font-bold">30-Min Response Time</span>
                            </div>
                        </div>
                    </div>
                    <div className="lg:w-1/2 w-full relative">
                        <div className="bg-white aspect-square rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col items-center justify-center p-12 text-center">
                            <div className="bg-brand-accent p-6 rounded-full inline-block mb-6 animate-pulse">
                                <MapPin size={64} className="text-brand-blue" />
                            </div>
                            <h2 className="text-3xl font-bold mb-4 font-display">Gauteng Coverage</h2>
                            <p className="text-zinc-500 mb-8 italic">We serve all suburbs within a 100km radius of Sandton & Pretoria Central.</p>
                            
                            <div className="flex gap-4">
                                <div className="p-4 bg-brand-blue text-white rounded-2xl">
                                    <p className="text-xs uppercase font-bold tracking-tighter opacity-80">Units in</p>
                                    <p className="text-xl font-bold">Joburg</p>
                                </div>
                                <div className="p-4 bg-brand-blue text-white rounded-2xl">
                                    <p className="text-xs uppercase font-bold tracking-tighter opacity-80">Units in</p>
                                    <p className="text-xl font-bold">Pretoria</p>
                                </div>
                            </div>

                            {/* Abstract Map Grid */}
                            <div className="absolute inset-0 opacity-10 pointer-events-none">
                                {Array.from({ length: 10 }).map((_, i) => (
                                    <div key={i} className="absolute w-full h-px bg-zinc-900" style={{ top: `${i * 10}%` }}></div>
                                ))}
                                {Array.from({ length: 10 }).map((_, i) => (
                                    <div key={i} className="absolute h-full w-px bg-zinc-900" style={{ left: `${i * 10}%` }}></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-8 font-display border-l-4 border-brand-blue pl-6 italic">Johannesburg Suburbs</h2>
                        <div className="grid grid-cols-2 gap-y-4">
                            {joburgAreas.map((area, i) => (
                                <motion.div 
                                    key={i} 
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex items-center gap-3 text-zinc-600 hover:text-brand-blue transition-colors cursor-default"
                                >
                                    <MapPin size={18} className="opacity-40" />
                                    <span className="font-medium">{area}</span>
                                </motion.div>
                            ))}
                        </div>
                        <div className="mt-12 p-8 bg-gray-50 rounded-2xl border border-gray-100">
                            <h4 className="font-bold mb-4">Joburg South & East?</h4>
                            <p className="text-zinc-500 text-sm">Yes, we also cover Alberton, Kempton Park, and Benoni. Request a dispatch on WhatsApp.</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-bold mb-8 font-display border-l-4 border-brand-blue pl-6 italic">Pretoria Suburbs</h2>
                        <div className="grid grid-cols-2 gap-y-4">
                            {pretoriaAreas.map((area, i) => (
                                <motion.div 
                                    key={i} 
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (i * 0.05) }}
                                    className="flex items-center gap-3 text-zinc-600 hover:text-brand-blue transition-colors cursor-default"
                                >
                                    <MapPin size={18} className="opacity-40" />
                                    <span className="font-medium">{area}</span>
                                </motion.div>
                            ))}
                        </div>
                        <div className="mt-12 p-8 bg-gray-50 rounded-2xl border border-gray-100">
                            <h4 className="font-bold mb-4">North & Far East CBD?</h4>
                            <p className="text-zinc-500 text-sm">We provide emergency coverage to all areas inclusive of Wonderboom and Silverton. Chat with us for details.</p>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="py-24 bg-brand-dark text-white text-center">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-8 font-display text-white italic">Don't see your suburb?</h2>
                    <p className="text-xl text-zinc-400 mb-12">Chances are we still cover you. We service the entire Gauteng province for major repairs and installations.</p>
                    <Link 
                        to="/contact" 
                        className="inline-flex items-center gap-3 bg-brand-blue text-white px-10 py-5 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20"
                    >
                        <MapPin />
                        Confirm Your Area Now
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Areas;
