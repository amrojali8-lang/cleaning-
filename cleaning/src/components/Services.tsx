import React from 'react';
import { Home, Sparkles, Building, Check, ArrowRight } from 'lucide-react';
import { Service } from '../types';

interface ServicesProps {
  onOpenBooking: (serviceType: string) => void;
}

export default function Services({ onOpenBooking }: ServicesProps) {
  const servicesList: Service[] = [
    {
      id: 'residential',
      title: 'Residential Cleaning',
      iconName: 'home',
      description: 'Our flagship upkeep routine designed to keep your private sanctuary pristine, fresh, and free of allergens and stress.',
      priceEstimate: 'From $120',
      features: [
        'Dusting all shelves & flat surfaces',
        'Vacuuming rugs, carpets, & furniture',
        'Sweeping & damp-mopping hard floors',
        'Wiping down outer small kitchen appliances',
        'Bed tidying & wastebasket emptying',
      ]
    },
    {
      id: 'deep',
      title: 'Deep & Detailed Cleaning',
      iconName: 'sparkles',
      description: 'An intensive, detailed top-to-bottom scrub perfect for seasonal changes, moving processes, or pre-event preparation.',
      priceEstimate: 'From $190',
      features: [
        'Inside oven & refrigerator detailed scrub',
        'Eliminating bathroom tile scale/mildew',
        'Scrubbing baseboards & light switch panels',
        'Detailed window sills & frame detailing',
        'Behind and underneath light furniture wipe',
      ]
    },
    {
      id: 'commercial',
      title: 'Commercial Cleaning',
      iconName: 'building',
      description: 'Professional, reliable after-hours maintenance of office buildings, storefronts, or shared properties to inspire staff.',
      priceEstimate: 'From $290',
      features: [
        'Sanitizing office desks & tech areas',
        'Deep lobby vacuuming & high-traffic wipes',
        'Restroom disinfection & replenishment',
        'Disinfecting garbage containers & breakrooms',
        'Custom scheduling & flexible key entry',
      ]
    }
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case 'home':
        return <Home className="h-6 w-6 text-sky-600" />;
      case 'sparkles':
        return <Sparkles className="h-6 w-6 text-sky-600" />;
      case 'building':
        return <Building className="h-6 w-6 text-sky-600" />;
      default:
        return <Sparkles className="h-6 w-6 text-sky-600" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-white Scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-600 rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Our Cleaning Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy font-sans mb-4">
            Elite Cleaning Tiers Configured For You
          </h2>
          <p className="text-slate-600 text-lg">
            Whether you want a casual weekly spruce up, a deep seasonal overhaul, or professional workplace support, we have an expert checklist ready.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service) => (
            <div
              key={service.id}
              className="flex flex-col h-full rounded-2xl bg-white border border-slate-100 p-6 shadow-sm hover:shadow-xl hover:border-sky-200 transition-all group"
            >
              {/* Icon Container */}
              <div className="h-12 w-12 bg-sky-50 rounded-xl flex items-center justify-center shrink-0 mb-6 group-hover:scale-105 transition-transform border border-sky-100">
                {getIcon(service.iconName)}
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold font-sans text-navy mb-3">
                {service.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features List */}
              <div className="space-y-3 mb-6 flex-grow border-t border-slate-50 pt-5">
                <span className="text-xs uppercase tracking-wide text-slate-400 font-extrabold font-sans">
                  What's Included:
                </span>
                <ul className="space-y-2.5">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-600 leading-snug">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price and CTA */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Approx. Cost</span>
                  <span className="text-lg font-bold font-sans text-navy">{service.priceEstimate}</span>
                </div>
                <button
                  onClick={() => onOpenBooking(service.id)}
                  className="rounded-xl bg-slate-50 text-sky-600 hover:bg-sky-600 hover:text-white font-bold text-xs py-2.5 px-4 transition-all flex items-center gap-1"
                >
                  <span>Select</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
