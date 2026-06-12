import React from 'react';
import { Star, Quote, ShieldAlert } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const reviews: Testimonial[] = [
    {
      id: 'rev-1',
      name: 'Sarah L.',
      location: 'Vancouver, BC',
      rating: 5,
      quote: "A1  EcoClean operates on a completely different tier. They wiped under objects rather than around them, and fluffed all sofa cushions. Walking into my fresh apartment is the highlight of my week."
    },
    {
      id: 'rev-2',
      name: 'Marcus K.',
      location: 'Calgary, AB',
      rating: 5,
      quote: "We use A1  EcoClean for our five boutique health lobbies and offices. Reliability is paramount, and they deliver flawless cleaning checklists after 8 PM every week. Staff immediately noticed the freshness."
    },
    {
      id: 'rev-3',
      name: 'Alisha K.',
      location: 'Toronto, ON',
      rating: 5,
      quote: "Outstanding deep cleaning experience during our moving-out process. The team scrubbed our oven, refrigerator coils, window frames, and decades-old bathroom scale back to a shining state. Got our deposit back instantly!"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-slate-50 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-600 rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Verified Customer Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy font-sans mb-4">
            Hear From Our Spotless Homes
          </h2>
          <p className="text-slate-600 text-lg">
            We love keeping our regular clients satisfied. Read genuine feedback from our residential and commercial clients.
          </p>
        </div>

        {/* 3-Card Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="relative flex flex-col justify-between rounded-2xl bg-white border border-slate-100 p-8 shadow-sm hover:shadow-md transition-all group"
            >
              {/* Quotation mark decoration */}
              <div className="absolute top-6 right-8 text-sky-100 group-hover:text-sky-200 transition-colors pointer-events-none">
                <Quote className="h-10 w-10 rotate-180" />
              </div>

              <div className="space-y-4 relative z-10 text-left">
                {/* Star Ratings */}
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-600 text-sm leading-relaxed italic">
                  "{review.quote}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-slate-50 text-left">
                {/* Placeholder avatar circle with user initials */}
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-sky-100 to-sky-200 text-sky-700 flex items-center justify-center font-bold text-xs select-none">
                  {review.name.split(' ')[0][0]}{review.name.split(' ')[1]?.[0] || ''}
                </div>
                <div>
                  <span className="block font-bold text-navy font-sans text-sm">
                    {review.name}
                  </span>
                  <span className="text-xs text-slate-400 block font-sans">
                    {review.location}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
