'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export default function ContactForm() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background with Texture */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://lauralevy.com/wp-content/themes/lauralevy.com/images/v2/properties/form-bg.jpg"
          alt="Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md border border-white/10 p-8 lg:p-16 shadow-2xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-6xl text-white mb-4">Get In <span className="text-secondary">Touch</span></h2>
            <p className="text-white/60 font-light tracking-widest uppercase text-sm">Let us help you find your perfect Colorado home</p>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] text-secondary font-bold">Full Name</label>
              <input 
                type="text" 
                placeholder="Your Name"
                className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors font-light placeholder:text-white/20"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] text-secondary font-bold">Email Address</label>
              <input 
                type="email" 
                placeholder="your@email.com"
                className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors font-light placeholder:text-white/20"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] text-secondary font-bold">Your Message</label>
              <textarea 
                rows={4}
                placeholder="How can we help you?"
                className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors font-light placeholder:text-white/20 resize-none"
              ></textarea>
            </div>
            
            <div className="md:col-span-2 flex justify-center mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-12 py-5 bg-gold-gradient text-white uppercase tracking-[0.3em] text-xs font-bold shadow-xl overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Send Message <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></div>
              </motion.button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
