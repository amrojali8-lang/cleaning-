import React, { useState } from 'react';
import { Sparkles, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter, ArrowUp, Send, Check } from 'lucide-react';

export default function Footer() {
  const [emailSub, setEmailSub] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSub = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailSub.trim()) {
      setSubscribed(true);
      setEmailSub('');
    }
  };

  const handles = [
    { name: 'Facebook', icon: <Facebook className="h-4 w-4" />, href: '#' },
    { name: 'Instagram', icon: <Instagram className="h-4 w-4" />, href: '#' },
    { name: 'Twitter', icon: <Twitter className="h-4 w-4" />, href: '#' },
    { name: 'LinkedIn', icon: <Linkedin className="h-4 w-4" />, href: '#' }
  ];

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="contact" className="bg-slate-900 text-slate-400 border-t border-slate-800 font-sans scroll-mt-10">
      
      {/* Upper footer links grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5 text-left">
            <a href="#home" onClick={(e) => handleScrollLink(e, '#home')} className="inline-flex items-center gap-2 group">
              <div className="h-8 w-8 bg-sky-505 bg-sky-500 rounded-xl flex items-center justify-center font-bold text-white shadow-md shadow-sky-900/50">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                A1&nbsp;&nbsp;<span className="text-sky-400">EcoClean</span>
              </span>
            </a>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              We deliver premium, high-integrity cleaning routines and deep-sanitize checklists for homes, estates, and offices. Environmentally certified, fully bonded, and meticulously polished.
            </p>

            {/* Social media icons */}
            <div className="flex gap-2.5 pt-1">
              {handles.map((sub) => (
                <a
                  key={sub.name}
                  href={sub.href}
                  className="h-8 w-8 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-sky-600 flex items-center justify-center transition-all"
                  aria-label={`Follow A1  EcoClean on ${sub.name}`}
                >
                  {sub.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-2 space-y-4 text-left">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-sans">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#home" onClick={(e) => handleScrollLink(e, '#home')} className="hover:text-white transition-colors">
                  Home Banner
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleScrollLink(e, '#services')} className="hover:text-white transition-colors">
                  Cleaning Services
                </a>
              </li>
              <li>
                <a href="#before-after" onClick={(e) => handleScrollLink(e, '#before-after')} className="hover:text-white transition-colors">
                  Interactive Slider
                </a>
              </li>
              <li>
                <a href="#why-choose-us" onClick={(e) => handleScrollLink(e, '#why-choose-us')} className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#testimonials" onClick={(e) => handleScrollLink(e, '#testimonials')} className="hover:text-white transition-colors">
                  Customer Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-sans">
              Contact Desk
            </h4>
            <ul className="space-y-3.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-sky-500 shrink-0" />
                <span className="leading-snug">
                  Toronto, ON, Canada
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-sky-500 shrink-0" />
                <a href="tel:4372126111" className="hover:text-white transition-colors">
                  437-212-6111
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-sky-500 shrink-0" />
                <a href="mailto:service@a1ecoclean.co" className="hover:text-white transition-colors font-sans">
                  service@a1ecoclean.co
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours / Newsletter */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest font-sans">
              Pristine Tips Mailing
            </h4>
            <p className="text-xs text-slate-400 leading-normal">
              Subscribe to receive clean organizational hacks and exclusive seasonal service codes directly.
            </p>

            <form onSubmit={handleSub} className="flex gap-2">
              <input
                required
                type="email"
                placeholder="email@example.com"
                value={emailSub}
                onChange={(e) => setEmailSub(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700/60 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors font-sans"
              />
              <button
                type="submit"
                className="rounded-xl bg-sky-600 hover:bg-sky-500 text-white p-2.5 transition-all shrink-0 flex items-center justify-center cursor-pointer"
                aria-label="Subscribe"
              >
                {subscribed ? <Check className="h-3.5 w-3.5 text-white" /> : <Send className="h-3.5 w-3.5" />}
              </button>
            </form>
            {subscribed && (
              <span className="block text-[11px] text-emerald-400 font-semibold mt-1">✓ Enrolled successfully!</span>
            )}

            <div className="pt-2">
              <span className="block text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Business Office Hours:</span>
              <span className="block text-xs text-slate-400 mt-0.5">Mon - Sat: 8:00 AM - 7:00 PM EST</span>
            </div>
          </div>

        </div>
      </div>

      {/* Lower Copyright Row */}
      <div className="border-t border-slate-800 bg-slate-950 py-6 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="font-sans leading-none">
            © {new Date().getFullYear()} A1&nbsp;&nbsp;EcoClean. All rights reserved.
          </div>

          <div className="flex gap-5 font-medium">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <button
              onClick={handleScrollTop}
              className="flex items-center gap-1 hover:text-white text-sky-400 font-semibold transition-colors focus:outline-none"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
}
