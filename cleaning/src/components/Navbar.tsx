import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, PhoneCall } from 'lucide-react';
import logoImg from '../assets/images/logo_1780802893985.png';

interface NavbarProps {
  onOpenBooking: (serviceType?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Before & After', href: '#before-after' },
    { name: 'Why Us', href: '#why-choose-us' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-sky-50 shadow-md py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2 group focus:outline-none"
          >
            <div className="relative h-9 w-9 rounded-xl flex items-center justify-center bg-white border border-slate-100 shadow-sm overflow-hidden group-hover:scale-105 transition-transform">
              <img
                src={logoImg}
                alt="A1  EcoClean Logo"
                className="h-full w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold font-sans text-xl leading-none text-navy tracking-tight">
                A1&nbsp;&nbsp;<span className="text-sky-500">EcoClean</span>
              </span>
              <span className="text-[10px] text-slate-400 tracking-wider font-semibold font-mono uppercase">
                Premium Services
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                style={index === 1 ? { backgroundColor: '#25e89f' } : undefined}
                className={`text-[15px] font-semibold transition-all py-1.5 focus:outline-none ${
                  index === 1
                    ? 'px-3.5 py-1.5 text-slate-950 rounded-lg font-bold shadow-sm shadow-emerald-200'
                    : 'text-slate-600 hover:text-sky-600 focus:text-sky-600'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Support + CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:4372126111"
              className="flex items-center gap-1.5 text-slate-500 hover:text-navy text-sm font-semibold transition-colors focus:outline-none"
            >
              <PhoneCall className="h-4 w-4 text-sky-500 animate-bounce" />
              <span>437-212-6111</span>
            </a>
            <button
              id="nav-get-quote"
              onClick={() => onOpenBooking()}
              className="rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-[14px] px-5 py-2.5 transition-all shadow-md shadow-sky-100 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            >
              Get a Free Quote
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-sky-50 hover:text-sky-600 transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

        </div>
      </header>

      {/* Mobile Drawer menu */}
      <div
        className={`fixed inset-0 z-30 bg-navy/20 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div
        className={`fixed top-0 bottom-0 right-0 z-40 w-72 max-w-[80vw] bg-white border-l border-slate-100 shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 flex flex-col h-full justify-between">
          <div className="space-y-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg flex items-center justify-center bg-white border border-slate-100 overflow-hidden shadow-sm">
                  <img
                    src={logoImg}
                    alt="A1  EcoClean Logo"
                    className="h-full w-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="font-extrabold font-sans text-lg text-navy">A1&nbsp;&nbsp;EcoClean</span>
              </div>
              <button
                id="close-mobile-drawer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-slate-400 hover:text-navy p-1 transition-colors"
                aria-label="Close drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-base font-semibold text-slate-600 hover:text-sky-600 hover:bg-sky-50 px-3 py-2 rounded-lg transition-all"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-100">
            <a
              href="tel:4372126111"
              className="flex items-center justify-center gap-2 text-slate-600 hover:text-sky-600 text-sm font-semibold p-2 border border-slate-200 rounded-xl"
            >
              <PhoneCall className="h-4 w-4 text-sky-500" />
              <span>437-212-6111</span>
            </a>
            <button
              id="mobile-drawer-quote"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 transition-colors text-center text-sm shadow-md"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
