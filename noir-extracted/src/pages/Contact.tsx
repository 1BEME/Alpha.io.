import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageSquare, Mail, MapPin, Clock, ShieldCheck, ChevronRight } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pt-32">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 
                            className="text-5xl md:text-6xl font-bold mb-8 font-display italic"
                        >
                            Get Professional Help Now
                        </h1>
                        <p className="text-xl text-zinc-600 mb-12 leading-relaxed">
                            Need an emergency repair or a detailed quote for a new installation? Our team is standing by to assist you 24/7 across Gauteng.
                        </p>

                        <div className="space-y-8 mb-12">
                            <div className="flex gap-6">
                                <div className="bg-brand-accent p-4 rounded-2xl text-brand-blue flex-shrink-0">
                                    <MessageSquare size={24} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-1">Instant Support</p>
                                    <button 
                                        onClick={() => {
                                            const event = new CustomEvent('toggleChat');
                                            window.dispatchEvent(event);
                                        }}
                                        className="text-2xl font-bold hover:text-brand-blue transition-colors font-display"
                                    >
                                        Chat With AI Assistant
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="bg-brand-accent p-4 rounded-2xl text-brand-blue flex-shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-1">Email Enquiries</p>
                                    <p className="text-2xl font-bold font-display">service@alphaplumbing.co.za</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex items-center gap-3">
                                <Clock className="text-brand-blue" size={20} />
                                <span className="font-bold text-sm">Open 24/7</span>
                            </div>
                            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex items-center gap-3">
                                <ShieldCheck className="text-blue-500" size={20} />
                                <span className="font-bold text-sm">Licensed Pro</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100 relative">
                            <div className="mb-8">
                                <h2 className="text-3xl font-bold mb-4 font-display italic">Request an Instant Quote</h2>
                                <p className="text-zinc-500">Fill out the form below and a technician will contact you within 15 minutes.</p>
                            </div>

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-zinc-700 mb-2">Full Name</label>
                                        <input type="text" placeholder="Your Name" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:bg-white transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-zinc-700 mb-2">Phone Number</label>
                                        <input type="tel" placeholder="012 345 6789" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:bg-white transition-all" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-zinc-700 mb-2">Property Area / Suburb</label>
                                    <input type="text" placeholder="e.g. Sandton" className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:bg-white transition-all" />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-zinc-700 mb-2">Service Required</label>
                                    <select className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:bg-white transition-all">
                                        <option>Select a service...</option>
                                        <option>Emergency Repair</option>
                                        <option>Blocked Drain</option>
                                        <option>Geyser Repair/Install</option>
                                        <option>Leak Detection</option>
                                        <option>Commercial Job</option>
                                        <option>Other Enquiry</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-zinc-700 mb-2">How can we help?</label>
                                    <textarea rows={4} placeholder="Describe your plumbing issue..." className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:bg-white transition-all"></textarea>
                                </div>

                                <motion.button 
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full bg-brand-blue text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-blue-500/30 flex items-center justify-center gap-3"
                                >
                                    Submit Request
                                    <ChevronRight size={20} />
                                </motion.button>

                                <p className="text-center text-xs text-zinc-400">
                                    By submitting, you agree to our 24/7 priority response service terms.
                                </p>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </section>
            
            <section className="py-24 bg-brand-dark overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <MapPin className="text-blue-400 mx-auto mb-6" size={48} />
                    <h2 className="text-4xl font-bold mb-6 text-white font-display italic">Johannesburg & Pretoria Central Dispatch</h2>
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
                        Our technicians are mobile-dispatched, meaning they operate strictly on-site to ensure the fastest possible arrival times.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Contact;
