import React from 'react';
import { Calendar, HelpCircle, ArrowRight } from 'lucide-react';

interface CtaBannerProps {
  onOpenBooking: () => void;
}

export default function CtaBanner({ onOpenBooking }: CtaBannerProps) {
  return (
    <section id="cta" className="relative py-16 bg-navy text-white overflow-hidden text-center sm:text-left">
      {/* Background radial highlight */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-sky-500/10 rounded-full blur-3xl" />
        {/* Subtle grid layout lines */}
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Main heading */}
          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-sans text-white">
              Ready for a Spotless Space?
            </h2>
            <p className="text-sky-150 text-base sm:text-lg text-slate-300">
              Book your premier cleaning service today and let our certified professionals handle the sweep while you sit back.
            </p>
          </div>

          {/* Action elements */}
          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto justify-center">
            
            <button
              id="cta-get-quote"
              onClick={onOpenBooking}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold font-sans px-8 py-4 text-base transition-all shadow-lg hover:shadow-sky-500/20 active:scale-98 cursor-pointer"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-5 w-5" />
            </button>

            <a
              href="mailto:contact@a1ecoclean.co"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border-2 border-sky-800 hover:border-sky-600 bg-navy text-white font-bold px-6 py-4 text-sm transition-all focus:outline-none"
            >
              <HelpCircle className="h-4 w-4 text-sky-400" />
              <span>Contact Desk</span>
            </a>

          </div>

        </div>
      </div>
    </section>
  );
}
