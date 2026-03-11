'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ChevronRight, MapPin, Home, Search, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://lauralevy.com/wp-content/uploads/2022/06/banner.jpg"
          alt="Colorado Real Estate"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/40 z-10"></div>
        <div className="absolute inset-0 bg-[url('https://lauralevy.com/wp-content/themes/lauralevy.com/images/v2/home/slide-overlay-02.png')] bg-center bg-cover opacity-35 z-20"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-30 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block text-primary font-medium uppercase tracking-[0.3em] text-sm lg:text-base mb-6">
            Welcome to the Peak of Luxury
          </span>
          
          <h1 className="text-5xl lg:text-9xl text-white mb-8 leading-tight tracking-tight font-marcellus">
            Property <span className="text-secondary italic font-serif">Showcase</span>
          </h1>
          
          <p className="text-lg lg:text-2xl text-white/90 font-light max-w-3xl mx-auto mb-12 leading-relaxed tracking-wide">
            Experience an elevated approach to Colorado real estate. From the foothills of Lyons to the heart of Boulder, we bring you the finest collection of luxury properties.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-12 py-6 bg-gold-gradient text-white uppercase tracking-[0.3em] text-xs font-bold overflow-hidden shadow-2xl"
            >
              <span className="relative z-10 flex items-center gap-3">
                View Active Listings <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-6 border border-white/40 text-white uppercase tracking-[0.3em] text-xs font-bold hover:bg-white hover:text-black transition-all duration-500 backdrop-blur-md"
            >
              Free Home Valuation
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-32 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
        <span className="text-[10px] text-white/40 uppercase tracking-[0.4em] [writing-mode:vertical-lr]">Scroll</span>
      </motion.div>

      {/* Quick Stats / Features */}
      <div className="absolute bottom-0 left-0 w-full z-30 hidden lg:block">
        <div className="container mx-auto px-12">
          <div className="flex items-center justify-between py-10 border-t border-white/10">
            <div className="flex items-center gap-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Boulder & Lyons</p>
                  <p className="text-white/50 text-xs uppercase tracking-widest">Primary Areas</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary">
                  <Home size={20} />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Luxury Estates</p>
                  <p className="text-white/50 text-xs uppercase tracking-widest">Specialization</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-white font-medium text-sm">Search Properties</p>
                <p className="text-white/50 text-xs uppercase tracking-widest">Find your home</p>
              </div>
              <button className="w-12 h-12 bg-white flex items-center justify-center text-black hover:bg-primary hover:text-white transition-all duration-300">
                <Search size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Socials (as per original design) */}
      <div className="fixed right-8 bottom-24 z-40 hidden xl:flex flex-col items-center gap-4">
        <div className="w-[1px] h-20 bg-white/30"></div>
        <div className="flex flex-col gap-3">
          {[
            { name: 'facebook', icon: Facebook },
            { name: 'instagram', icon: Instagram },
            { name: 'linkedin', icon: Linkedin },
            { name: 'youtube', icon: Youtube },
          ].map((social) => (
            <a 
              key={social.name}
              href="#" 
              className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-gold-gradient transition-all duration-300 shadow-lg"
              aria-label={social.name}
            >
              <social.icon size={16} />
            </a>
          ))}
        </div>
        <span className="text-[10px] text-white/40 uppercase tracking-[0.4em] [writing-mode:vertical-lr] mt-4">
          Follow Us
        </span>
      </div>
    </section>
  );
}
