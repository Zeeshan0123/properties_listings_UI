'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navItems = [
  {
    name: 'About',
    href: '#',
    subMenu: [
      { name: 'Meet Laura Levy', href: '#' },
      { name: 'Media & Industry Recognition', href: '#' },
      { name: 'Portfolio', href: '#' },
      { name: 'Contact', href: '#' },
      { name: 'Coldwell Banker', href: '#' },
      { name: 'Coldwell Banker Global Luxury', href: '#' },
    ],
  },
  {
    name: 'Properties',
    href: '#',
    subMenu: [
      { name: 'Property Showcase', href: '#' },
      { name: 'Active Listings', href: '#' },
      { name: 'Recent Sales', href: '#' },
      { name: 'Search Properties', href: '#' },
    ],
  },
  {
    name: 'Communities',
    href: '#',
    subMenu: [
      { name: 'Lyons Area', href: '#' },
      { name: 'Estes Park', href: '#' },
      { name: 'West Longmont', href: '#' },
      { name: 'North Boulder / Foothills', href: '#' },
      { name: 'Boulder Foothills', href: '#' },
      { name: 'Central Boulder', href: '#' },
      { name: 'South Boulder', href: '#' },
      { name: 'Longmont', href: '#' },
      { name: 'Berthoud', href: '#' },
      { name: 'Glen Haven Area', href: '#' },
      { name: 'Loveland', href: '#' },
      { name: 'Gunbarrel / Boulder', href: '#' },
    ],
  },
  {
    name: 'Buyers',
    href: '#',
    subMenu: [
      { name: 'Preferred Lenders', href: '#' },
      { name: 'Mortgage Calculator', href: '#' },
      { name: 'Move Meter', href: '#' },
      { name: 'Case Studies & Testimonials', href: '#' },
    ],
  },
  {
    name: 'Sellers',
    href: '#',
    subMenu: [
      { name: 'Marketing: An Elevated Approach', href: '#' },
      { name: 'What is My Home Worth?', href: '#' },
      { name: 'Case Studies & Testimonials', href: '#' },
    ],
  },
  {
    name: 'Concierge',
    href: '#',
    subMenu: [
      { name: 'Events Calendar', href: '#' },
      { name: 'Elevated Living Blog', href: '#' },
      { name: 'Preferred Vendors', href: '#' },
    ],
  },
  { name: 'Get the App', href: '#' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? 'bg-black/90 py-4 shadow-lg' : 'bg-transparent py-10'
        }`}
      >
        <div className="container mx-auto px-4 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="relative group">
              <div className="w-32 lg:w-40 transition-transform duration-500 group-hover:scale-105">
                <Image
                  src="https://lauralevy.com/wp-content/uploads/2026/02/site-logo-header-v2.png"
                  alt="Laura Levy"
                  width={160}
                  height={50}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-col items-end flex-1 ml-12">
              {/* Top Bar: Tagline & Contact */}
              <div className="flex items-center justify-between w-full mb-6">
                <div className="flex items-center gap-4">
                  <div className="h-[1px] w-10 bg-white/20"></div>
                  <span className="text-secondary text-sm lg:text-base uppercase tracking-[0.05em] font-light">
                    An Elevated Approach To Colorado Real Estate
                  </span>
                  <div className="h-[1px] w-10 bg-white/20"></div>
                </div>
                
                <div className="flex items-center gap-6">
                  <a href="tel:303.931.8080" className="flex items-center gap-2 text-white text-sm tracking-widest hover:text-primary transition-colors">
                    <Phone size={14} className="text-primary" />
                    303.931.8080
                  </a>
                  <a href="mailto:laura.levy@cbrealty.com" className="flex items-center gap-2 text-white text-sm tracking-widest hover:text-primary transition-colors">
                    <Mail size={14} className="text-primary" />
                    laura.levy@cbrealty.com
                  </a>
                </div>
              </div>

              {/* Main Nav */}
              <nav>
                <ul className="flex items-center gap-8">
                  {navItems.map((item) => (
                    <li key={item.name} className="relative group">
                      <Link 
                        href={item.href}
                        className="text-white text-sm uppercase tracking-widest py-2 block relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-gradient after:transition-all after:duration-300 group-hover:after:w-full"
                      >
                        {item.name}
                      </Link>
                      
                      {item.subMenu && (
                        <ul className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-black/95 border-t-2 border-primary opacity-0 invisible translate-y-4 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 shadow-2xl">
                          {item.subMenu.map((sub) => (
                            <li key={sub.name} className="border-b border-white/5 last:border-0">
                              <Link 
                                href={sub.href}
                                className="block px-6 py-4 text-secondary text-xs uppercase tracking-widest hover:bg-gold-gradient hover:text-white transition-all duration-300"
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Mobile Menu Trigger */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 border border-primary/50 bg-black/60 rounded-sm"
              aria-label="Open Menu"
            >
              <span className="w-6 h-[2px] bg-primary"></span>
              <span className="w-6 h-[2px] bg-secondary"></span>
              <span className="w-6 h-[2px] bg-primary"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Off-canvas Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-full max-w-md h-full bg-gradient-to-r from-[#8c6649] to-[#22170e] z-[70] shadow-2xl overflow-y-auto"
            >
              <div className="p-12 relative h-full flex flex-col">
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="absolute top-8 right-8 w-12 h-12 flex items-center justify-center border border-primary/50 bg-black/40 text-secondary hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>

                <div className="mt-12 space-y-8">
                  {navItems.map((item) => (
                    <div key={item.name} className="space-y-4">
                      <Link 
                        href={item.href}
                        className="text-white font-marcellus text-2xl uppercase tracking-widest block hover:text-secondary transition-colors"
                        onClick={() => !item.subMenu && setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                      {item.subMenu && (
                        <ul className="pl-4 space-y-3 border-l border-white/10">
                          {item.subMenu.map((sub) => (
                            <li key={sub.name}>
                              <Link 
                                href={sub.href}
                                className="text-secondary/80 text-sm uppercase tracking-widest hover:text-white transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-12 border-t border-white/10">
                  <div className="space-y-4">
                    <a href="tel:303.931.8080" className="flex items-center gap-3 text-white tracking-widest">
                      <Phone size={18} className="text-secondary" />
                      303.931.8080
                    </a>
                    <a href="mailto:laura.levy@cbrealty.com" className="flex items-center gap-3 text-white tracking-widest break-all">
                      <Mail size={18} className="text-secondary" />
                      laura.levy@cbrealty.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
