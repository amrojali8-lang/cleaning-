import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Utensils, Bath, Sofa, HelpCircle, ArrowLeftRight, Check, AlertTriangle, Eye } from 'lucide-react';
import { BeforeAfterPair } from '../types';

// Import assets with correct naming
import kitchenDirty from '../assets/images/kitchen_dirty_1780457744041.png';
import kitchenClean from '../assets/images/kitchen_clean_1780457727451.png';
import bathroomDirty from '../assets/images/bathroom_dirty_1780457778773.png';
import bathroomClean from '../assets/images/bathroom_clean_1780457762132.png';
import livingDirty from '../assets/images/living_dirty_1780457808845.png';
import livingClean from '../assets/images/living_clean_1780457795913.png';

export default function BeforeAfterSlider() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const rooms: BeforeAfterPair[] = [
    {
      id: 'kitchen',
      title: 'Kitchen Extraction & Polish',
      subtitle: 'Grease, carbon residues, and organic soils completely sanitized.',
      dirtyText: 'Stubborn grease splatter, stove carbon crusts, dusty ventilation grids, and scale around chrome sink basins.',
      cleanText: 'Deep scrubbed backsplashes, micro-polished stainless steel, degreased range hoods, clean cabinet faces, and sanitized countertops.',
      beforeImage: kitchenDirty,
      afterImage: kitchenClean,
      beforeAlt: 'Messy Kitchen',
      afterAlt: 'Pristine Clean Kitchen'
    } as any,
    {
      id: 'bathroom',
      title: 'Surgical Bathroom Hygiene',
      subtitle: 'Complete calcium scale removal, sterilization, and streak-free brilliance.',
      dirtyText: 'Hard-water stains, mineral scum on glass doors, mildewed floor lines, and heavily fogged vanity mirrors.',
      cleanText: 'Porcelain fixtures sterilized, high-pressure grout extraction, bright chrome polish, deep tub sterilization, and sparkling mirrors.',
      beforeImage: bathroomDirty,
      afterImage: bathroomClean,
      beforeAlt: 'Water-stained Bathroom',
      afterAlt: 'Spotless Clean Bathroom'
    } as any,
    {
      id: 'living',
      title: 'Living Area Serenity Refresh',
      subtitle: 'Complete dusting, fiber detailing, and organized visual harmony.',
      dirtyText: 'Atmospheric dust layers on consoles, neglected baseboards, pet dander in textiles, and cluttered living layouts.',
      cleanText: 'HEPA vacuums on rugs, hand-detailed baseboards, detailed micro-dusting on all surfaces, plumped textiles, and crisp fresh air.',
      beforeImage: livingDirty,
      afterImage: livingClean,
      beforeAlt: 'Disorganized Living Room',
      afterAlt: 'Calm Tidy Living Room'
    } as any
  ];

  const currentPair = rooms[activeTab];

  const handleTabChange = (index: number) => {
    setActiveTab(index);
    setSliderPosition(50); // Reset smooth position to center
  };

  const roomIcons = [
    <Utensils className="h-4 w-4" key="utensils" />,
    <Bath className="h-4 w-4" key="bath" />,
    <Sofa className="h-4 w-4" key="sofa" />
  ];

  // Professional Drag Calculation Handler (Pointer Events support Mouse, Stylus, and Touch screens flawlessly)
  // Clean, high-performance math avoiding layout shifts or rapid state re-computations
  const calculatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return; // Only track left click
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    calculatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    calculatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <section id="before-after" className="py-24 bg-gradient-to-b from-slate-50 to-white border-y border-slate-100 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Modern Clean Header */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-700 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase mb-4 border border-sky-100/60 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-sky-500 animate-pulse" />
            <span>Eco-Friendly Transformations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-navy font-sans tracking-tight mb-4">
            See the A1&nbsp;&nbsp;EcoClean Difference
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Drag the interactive slider back and forth to inspect our microscopic deep-cleaning quality in high resolution.
          </p>
        </motion.div>

        {/* Tab Selectors with high-contrast active state */}
        <div className="flex justify-center gap-2.5 sm:gap-4 mb-10">
          {rooms.map((room, index) => (
            <button
              id={`tab-${room.id}`}
              key={room.id}
              onClick={() => handleTabChange(index)}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 focus:outline-none ${
                activeTab === index
                  ? 'bg-sky-600 text-white shadow-xl shadow-sky-500/20 scale-102 border-transparent'
                  : 'bg-white text-slate-600 border border-slate-200/80 hover:border-sky-300 hover:text-sky-600 hover:bg-sky-50/20'
              }`}
            >
              {roomIcons[index]}
              <span className="capitalize">{room.id}</span>
            </button>
          ))}
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Descriptive text and metadata card */}
          <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPair.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <span className="text-xs font-extrabold text-sky-600 uppercase tracking-widest font-mono">
                    Professional Showcase
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-navy font-sans tracking-tight leading-tight">
                    {currentPair.title}
                  </h3>
                </div>
                
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {currentPair.subtitle}
                </p>

                {/* Compare Checklist cards */}
                <div className="space-y-4 pt-1">
                  <div className="p-4 bg-red-50/50 rounded-2xl border border-red-100 flex gap-3.5 shadow-sm transition-all hover:bg-red-50">
                    <div className="h-6 w-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs font-bold shrink-0">
                      <AlertTriangle className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <span className="font-extrabold text-xs text-red-800 uppercase tracking-wider block">Typical Mess Challenges</span>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{currentPair.dirtyText}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-sky-50/60 rounded-2xl border border-sky-100 flex gap-3.5 shadow-sm transition-all hover:bg-sky-50/90">
                    <div className="h-6 w-6 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center text-xs font-bold shrink-0">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <span className="font-extrabold text-xs text-sky-800 uppercase tracking-wider block">Our Micro-Sterilization Solution</span>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{currentPair.cleanText}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick action controls for preset comparison states */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between gap-4">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quick Controls</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => setSliderPosition(100)} 
                  className={`text-xs px-2.5 py-1.5 rounded-lg border transition-all ${sliderPosition > 95 ? 'bg-navy text-white border-navy font-bold' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
                >
                  Dirty
                </button>
                <button 
                  onClick={() => setSliderPosition(50)} 
                  className={`text-xs px-2.5 py-1.5 rounded-lg border transition-all ${sliderPosition > 40 && sliderPosition < 60 ? 'bg-navy text-white border-navy font-bold' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
                >
                  50/50 Split
                </button>
                <button 
                  onClick={() => setSliderPosition(0)} 
                  className={`text-xs px-2.5 py-1.5 rounded-lg border transition-all ${sliderPosition < 5 ? 'bg-navy text-white border-navy font-bold' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}
                >
                  Clean
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Premium comparison container with absolute alignment */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPair.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-video w-full select-none overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl shadow-sky-950/10 border border-slate-100 touch-none"
                ref={containerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                style={{ touchAction: 'none' }} // Crucial to prevent accidental page scroll on mobile swipe
              >
                {/* Underneath Base Layer: AFTER (Clean Image) */}
                <img
                  src={currentPair.afterImage}
                  alt={currentPair.afterAlt}
                  className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />

                {/* Spliced Overlay Layer: BEFORE (Dirty Image, clipped relative to slider coordinate) */}
                <div
                  className="absolute inset-0 overflow-hidden select-none pointer-events-none"
                  style={{
                    clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                    WebkitClipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
                  }}
                >
                  <img
                    src={currentPair.beforeImage}
                    alt={currentPair.beforeAlt}
                    className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
                    style={{ width: containerRef.current?.getBoundingClientRect().width }} // Force exact overlap matching parent dimensions
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Interactive Solid Badges */}
                <div className="absolute top-4 left-4 z-10 bg-slate-900/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-extrabold font-mono tracking-widest px-3 py-1.5 rounded-full select-none pointer-events-none uppercase">
                  Before Deepclean
                </div>

                <div className="absolute top-4 right-4 z-10 bg-sky-600/90 backdrop-blur-md border border-sky-400/30 text-white text-[11px] font-extrabold font-mono tracking-widest px-3 py-1.5 rounded-full select-none pointer-events-none uppercase shadow-md">
                  A1&nbsp;&nbsp;EcoClean
                </div>

                {/* Draggable vertical divider handle bar */}
                <div
                  className="absolute top-0 bottom-0 w-1 cursor-ew-resize z-20"
                  style={{ left: `${sliderPosition}%` }}
                >
                  {/* Subtle focus shadow highlight line */}
                  <div className="absolute top-0 bottom-0 left-[-4px] right-[-4px] hover:bg-white/10 active:bg-white/25 transition-colors" />
                  
                  {/* Actual white divider line */}
                  <div className="absolute top-0 bottom-0 w-[3px] bg-white shadow-[0_0_10px_rgba(34,197,126,0.5)]" />

                  {/* Glassmorphism Drag Handle button */}
                  <div 
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center border-2 border-white select-none transition-all duration-200 ${
                      isDragging 
                        ? 'bg-sky-600 scale-110 shadow-[0_0_20px_rgba(26,163,103,0.4)]' 
                        : 'bg-white shadow-[0_10px_25px_rgba(0,0,0,0.15)] hover:scale-105 hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)]'
                    }`}
                  >
                    <ArrowLeftRight className={`h-4 w-4 transition-colors ${isDragging ? 'text-white' : 'text-sky-600'}`} />
                  </div>
                </div>

                {/* Absolute Drag Instructions Helper Overlay */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-black/40 backdrop-blur-sm rounded-xl px-4 py-1.5 border border-white/10 flex items-center gap-2 pointer-events-none">
                  <Eye className="h-3.5 w-3.5 text-white/80 shrink-0" />
                  <span className="text-[10px] sm:text-xs text-white/95 font-semibold font-sans tracking-wide">
                    {isDragging ? "Scrubbing..." : "Drag slider center to clean"}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
