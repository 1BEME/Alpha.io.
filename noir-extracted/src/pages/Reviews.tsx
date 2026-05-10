import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare, Quote, CheckCircle2 } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    { name: "Sipho M.", area: "Sandton", date: "2 days ago", text: "Burst pipe at 2AM. Alpha was at my door in 20 minutes. Professional service!" },
    { name: "Sarah J.", area: "Centurion", date: "1 week ago", text: "The team fixed my blocked drain very quickly. The price was exactly as quoted." },
    { name: "David K.", area: "Pretoria East", date: "2 weeks ago", text: "Highly recommend for leak detection. They found the issue without breaking any walls." },
    { name: "Michael O.", area: "Randburg", date: "3 weeks ago", text: "Best plumbing company in Joburg. Reliable, friendly, and they clean up after themselves." },
    { name: "Jessica L.", area: "Midrand", date: "1 month ago", text: "Geyser was out. They replaced it the same day. Incredible service speed." },
    { name: "Robert P.", area: "Rosebank", date: "1 month ago", text: "Very knowledgeable team. They explained the problem clearly and fixed it permanently." },
  ];

  return (
    <div className="pt-32">
       <section className="py-24 bg-gray-50 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 font-display italic">Trusted by 50,000+ Homes</h1>
              <div className="flex items-center justify-center gap-1 text-yellow-500 mb-6">
                 {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={32} />)}
              </div>
              <p className="text-xl text-zinc-600 max-w-2xl mx-auto italic">
                Read the latest verified reviews from your neighbours in Johannesburg and Pretoria.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white p-10 rounded-[2rem] shadow-sm border border-gray-100 relative group transition-all hover:shadow-xl"
                >
                  <div className="absolute top-8 right-8 text-brand-blue/10 group-hover:text-brand-blue/20 transition-colors">
                    <Quote size={40} />
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500 mb-6">
                    {[...Array(5)].map((_, j) => <Star key={j} fill="currentColor" size={16} />)}
                  </div>
                  <p className="text-lg mb-8 text-zinc-700 leading-relaxed italic">"{review.text}"</p>
                  <div className="flex items-center justify-between border-t border-gray-50 pt-6">
                    <div>
                      <p className="font-bold text-zinc-900 flex items-center gap-1">
                        {review.name}
                        <CheckCircle2 size={14} className="text-blue-500" />
                      </p>
                      <p className="text-sm text-brand-blue font-medium">{review.area}</p>
                    </div>
                    <span className="text-xs text-zinc-400 font-medium">{review.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-20 text-center">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-zinc-900 px-10 py-5 rounded-2xl font-bold border border-gray-200 shadow-sm hover:bg-gray-50 transition-all flex items-center gap-3 mx-auto"
              >
                <MessageSquare size={20} className="text-brand-blue" />
                Read More Google Reviews
              </motion.button>
            </div>
         </div>
       </section>

       <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-12 bg-brand-accent p-12 md:p-20 rounded-[3rem]">
            <div className="max-w-xl">
              <h2 className="text-4xl font-bold mb-6 font-display italic">Had a great experience with us?</h2>
              <p className="text-lg text-zinc-600">Your feedback helps us continue to provide the highest level of service in Gauteng. Please take a moment to leave a review.</p>
            </div>
            <motion.a 
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-blue text-white px-10 py-5 rounded-2xl font-bold inline-flex items-center gap-2 shadow-2xl shadow-blue-500/30 whitespace-nowrap"
            >
              Leave a Review
            </motion.a>
         </div>
       </section>
    </div>
  );
};

export default Reviews;
