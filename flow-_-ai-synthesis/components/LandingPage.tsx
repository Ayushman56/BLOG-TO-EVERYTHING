
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { FEATURES } from '../constants';

interface LandingPageProps {
  onStart: () => void;
}

const MorphingBlob = ({ className, delay = 0, color = "#4285F4" }: { className?: string; delay?: number; color?: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ 
      opacity: 0.15, 
      scale: [1, 1.2, 1],
      rotate: [0, 90, 180, 270, 360]
    }}
    transition={{ 
      duration: 30, 
      repeat: Infinity, 
      delay,
      ease: "linear" 
    }}
    className={`blob blob-animate ${className}`}
    style={{ background: color }}
  />
);

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={targetRef} className="relative min-h-screen">
      {/* Background Decor */}
      <MorphingBlob className="w-[600px] h-[600px] -top-20 -left-20" color="#4285F4" />
      <MorphingBlob className="w-[500px] h-[500px] bottom-0 right-0" color="#EA4335" delay={2} />
      <MorphingBlob className="w-[400px] h-[400px] top-1/2 left-1/4" color="#FBBC04" delay={5} />
      <MorphingBlob className="w-[400px] h-[400px] top-1/4 right-1/3" color="#34A853" delay={10} />

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto overflow-visible">
        <motion.div style={{ y, opacity }} className="text-center z-10 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 px-5 py-2 rounded-full glass border border-white/50 text-sm font-semibold text-indigo-600 mb-10 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-[#FBBC04] animate-pulse" />
            <span>Fluid AI content engine</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="text-6xl md:text-[8rem] font-poppins font-black mb-8 leading-[0.95] tracking-tighter text-slate-900"
          >
            Blog-to-<span className="flow-text">Everything</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-16 font-medium leading-relaxed"
          >
            The world's most fluid AI content transformer. Turn one piece of writing into a complete multi-platform campaign instantly.
          </motion.p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(66, 133, 244, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={onStart}
              className="px-14 py-6 bg-[#4285F4] text-white rounded-full font-bold text-xl shadow-2xl flex items-center group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Get Started
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </span>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </motion.button>
            
            <motion.button
              whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
              className="px-12 py-6 glass rounded-full font-bold text-xl text-slate-700 flex items-center border-none transition-all"
            >
              Watch Demo
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Mockup with Perspective */}
        <motion.div
          initial={{ opacity: 0, rotateX: 20, y: 100 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-32 relative max-w-6xl mx-auto"
        >
          <motion.div 
            whileHover={{ rotateX: 2, rotateY: -2, scale: 1.01 }}
            className="glass rounded-[48px] overflow-hidden shadow-[0_60px_120px_-20px_rgba(0,0,0,0.15)] p-3"
          >
            <div className="bg-white rounded-[36px] aspect-video overflow-hidden border border-white/50 relative">
               <img 
                 src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=1200&q=80" 
                 alt="UI Preview" 
                 className="w-full h-full object-cover opacity-90"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent"></div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features with Staggered Reveal */}
      <section className="py-48 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-32">
            <h2 className="text-5xl md:text-6xl font-poppins font-bold mb-8 tracking-tight text-slate-900">Elegance meets Engineering</h2>
            <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium">Every interaction designed to feel like magic, powered by the latest Gemini 3 Flash engine.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -15, scale: 1.02 }}
                className="glass p-12 rounded-[40px] group transition-all"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-10 shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all border border-slate-100">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed text-lg font-medium">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflows */}
      <section className="py-48 bg-slate-50/10 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-5xl font-poppins font-bold mb-32 text-center text-slate-900">The Fluid Workflow</h2>
          
          <div className="space-y-48">
            {[
              { 
                step: '01', 
                title: 'Capture', 
                desc: 'Paste your raw thoughts or a polished article. We handle the heavy lifting.',
                color: 'text-[#4285F4]'
              },
              { 
                step: '02', 
                title: 'Refine', 
                desc: 'Choose your platforms. Adjust tone and length using our spring-physics controls.',
                color: 'text-[#EA4335]'
              },
              { 
                step: '03', 
                title: 'Impact', 
                desc: 'Get platform-ready content that feels human and drives real results.',
                color: 'text-[#34A853]'
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-100px", once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col md:flex-row items-center gap-16"
              >
                <div className={`text-[12rem] font-poppins font-black opacity-10 ${item.color} leading-none select-none`}>
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-5xl font-bold mb-8 flex items-center tracking-tight text-slate-900">
                    <CheckCircle2 className={`w-10 h-10 mr-5 ${item.color}`} />
                    {item.title}
                  </h3>
                  <p className="text-2xl text-slate-600 leading-relaxed font-medium">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-60 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <h2 className="text-6xl md:text-7xl font-poppins font-bold mb-12 tracking-tighter text-slate-900">Ready to go fluid?</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="px-20 py-8 bg-[#4285F4] text-white rounded-full font-bold text-2xl shadow-[0_40px_80px_-15px_rgba(66, 133, 244, 0.3)] group flex items-center mx-auto"
          >
            Transform Now
            <ArrowRight className="ml-4 group-hover:translate-x-3 transition-transform" />
          </motion.button>
        </div>
      </section>
    </div>
  );
};
