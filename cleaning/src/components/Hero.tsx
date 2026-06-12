import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Clock, Award } from 'lucide-react';
import livingClean from '../assets/images/living_clean_1780457795913.png';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const handleLearnMore = () => {
    const servicesSection = document.querySelector('#services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative min-h-[95vh] flex items-center pt-24 pb-16 overflow-hidden bg-slate-50">
      
      {/* Background elegant blob decorations and light blueprints */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-sky-200/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 left-10 w-80 h-80 bg-sky-100/50 rounded-full blur-3xl" />
        {/* Subtle grid lines */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#0284c7_1px,transparent_1px),linear-gradient(to_bottom,#0284c7_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Copy Column */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Banner Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-sky-100/70 border border-sky-200/50 rounded-full px-3 py-1.5"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              <span className="text-xs font-bold text-sky-800 uppercase tracking-widest font-sans">
                Professional Cleaners — A1&nbsp;&nbsp;EcoClean
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy tracking-tight leading-[1.1] font-sans"
            >
              A Cleaner Home <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-sky-700">Starts Here</span>
            </motion.h1>

            {/* Subheadline Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-600 text-lg sm:text-xl leading-relaxed max-w-2xl"
            >
              Experience pristine spaces modeled after Canadian luxury hospitality. We disinfect, polish, and transform your home or workspace with our eco-friendly premium cleaning services.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                id="hero-book-now"
                onClick={onOpenBooking}
                className="group flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold px-8 py-4 text-base shadow-lg shadow-sky-200 hover:shadow-xl transition-all cursor-pointer"
              >
                <span>Book Your Clean Now</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                id="hero-learn-more"
                onClick={handleLearnMore}
                className="flex items-center justify-center rounded-xl border-2 border-slate-200 hover:border-sky-300 bg-white text-navy font-bold px-8 py-4 text-base transition-all cursor-pointer"
              >
                <span>Explore Services</span>
              </button>
            </motion.div>

            {/* Hero Trust Badges row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100"
            >
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-navy uppercase font-sans">Bonded & Insured</span>
                  <span className="text-[11px] text-slate-500 block">100% Safe Liability Coverage</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5 text-sky-500" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-navy uppercase font-sans">Same-Day Booking</span>
                  <span className="text-[11px] text-slate-500 block">Subject to local availability</span>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-yellow-50 border border-yellow-100 flex items-center justify-center shrink-0">
                  <Award className="h-5 w-5 text-yellow-500" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-navy uppercase font-sans">5-Star Quality</span>
                  <span className="text-[11px] text-slate-500 block">Eco-certified solutions</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Graphical/Illustrative Column */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-md mx-auto aspect-square bg-sky-100 rounded-3xl overflow-hidden shadow-2xl group border border-white"
            >
              {/* Fresh modern clean living room background */}
              <img
                src={livingClean}
                alt="A1  EcoClean Interior Spotless Work"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay with subtle clean sparkle effects */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
              
              {/* Floating review card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-sky-50"
              >
                <div className="flex items-center gap-1 mb-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-navy font-sans text-xs font-extrabold ml-1.5">4.9/5 Core Rating</span>
                </div>
                <p className="text-slate-600 text-xs italic leading-relaxed">
                  "The deep kitchen clean was magnificent. They scraped away years of tile film, looking forward to our weekly runs!"
                </p>
                <span className="block mt-1 text-[11px] text-slate-400 font-extrabold uppercase font-sans tracking-wide">
                  — Robert M., Toronto ON
                </span>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
