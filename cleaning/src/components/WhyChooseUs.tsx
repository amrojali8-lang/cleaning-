import React from 'react';
import { Award, Leaf, Calendar, HeartHandshake, Home, MapPin, Star } from 'lucide-react';

export default function WhyChooseUs() {
  const highlights = [
    {
      id: 'pros',
      icon: <Award className="h-6 w-6 text-sky-600" />,
      title: 'Trained Professionals',
      desc: 'All A1  EcoClean cleaners are background-checked, fully insured, and undergo dry-run field training to master premium micro-dusting and polishing protocols.'
    },
    {
      id: 'eco',
      icon: <Leaf className="h-6 w-6 text-sky-600" />,
      title: 'Eco-Friendly Products',
      desc: 'We sanitize entirely with non-toxic, eco-certified detergents and microfilters that are 100% safe for kids, family members, and companion pets.'
    },
    {
      id: 'flexible',
      icon: <Calendar className="h-6 w-6 text-sky-600" />,
      title: 'Flexible Scheduling',
      desc: 'Book our team morning, afternoon, or evening. Select high-frequency weekly visits, monthly appointments, or reschedule on short notice via SMS.'
    },
    {
      id: 'guaranteed',
      icon: <HeartHandshake className="h-6 w-6 text-sky-600" />,
      title: 'Satisfaction Guaranteed',
      desc: 'If any spot in your booking checklist fails your standard, call us within 24 hours and a professional supervisor will reclean it at zero charge.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-white border-b border-slate-100 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-600 rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Our Commitments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy font-sans mb-4">
            Setting the Standard in Professional Cleaning
          </h2>
          <p className="text-slate-600 text-lg">
            We operate with absolute reliability, transparent pricing, and professional field oversight so you have total peace of mind.
          </p>
        </div>

        {/* 4-Grid Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {highlights.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 sm:gap-5 p-6 rounded-2xl border border-slate-50 bg-slate-50/30 hover:bg-slate-50/80 transition-colors"
            >
              <div className="h-12 w-12 rounded-xl bg-sky-100/70 text-sky-600 flex items-center justify-center shrink-0 border border-sky-200/25">
                {item.icon}
              </div>
              <div className="space-y-1.5">
                <h3 className="font-bold font-sans text-lg text-navy">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Confidence metric stats */}
        <div className="bg-sky-900 rounded-2xl py-10 px-6 md:px-12 text-white relative overflow-hidden">
          {/* Subtle decoration bubble */}
          <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-sky-800/40 blur-2xl pointer-events-none" />
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y divide-sky-800 lg:divide-y-0 lg:divide-x divide-sky-800/40">
            
            <div className="space-y-1 pt-6 lg:pt-0">
              <span className="block text-3xl md:text-4xl font-black font-sans tracking-tight">15,000+</span>
              <span className="text-sky-200 text-xs font-medium uppercase tracking-wider font-sans">Homes Cleaned</span>
            </div>

            <div className="space-y-1 pt-6 lg:pt-0">
              <span className="block text-3xl md:text-4xl font-black font-sans tracking-tight">100%</span>
              <span className="text-sky-200 text-xs font-medium uppercase tracking-wider font-sans">Certified Cleaners</span>
            </div>

            <div className="space-y-1 pt-6 lg:pt-0">
              <span className="block text-3xl md:text-4xl font-black font-sans tracking-tight">4.9/5</span>
              <span className="text-sky-200 text-xs font-medium uppercase tracking-wider font-sans">Average Rating</span>
            </div>

            <div className="space-y-1 pt-6 lg:pt-0">
              <span className="block text-3xl md:text-4xl font-black font-sans tracking-tight">25+</span>
              <span className="text-sky-200 text-xs font-medium uppercase tracking-wider font-sans">Cities Served</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
