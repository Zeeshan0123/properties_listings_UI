'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Facebook, Twitter, Youtube, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-12 overflow-hidden bg-[#0a0a0a]">
      {/* Background Texture */}
      <div className="absolute inset-0 z-0 opacity-20">
        <Image
          src="https://lauralevy.com/wp-content/themes/lauralevy.com/images/v2/footer-bg.jpg"
          alt="Footer Background"
          fill
          className="object-cover"
        />
      </div>

      {/* Large Background Logo */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.03] z-0 pointer-events-none">
        <Image
          src="https://lauralevy.com/wp-content/themes/lauralevy.com/images/v2/logo-outline.png"
          alt="Logo Outline"
          fill
          className="object-contain"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
          {/* Logo & Branding */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <Link href="/" className="mb-12 block">
              <Image
                src="https://lauralevy.com/wp-content/uploads/2024/04/footer-logo.png"
                alt="Laura Levy"
                width={350}
                height={120}
                className="max-w-full h-auto"
              />
            </Link>
            <p className="text-secondary/60 max-w-md font-light leading-relaxed tracking-wide">
              Providing an elevated approach to Colorado real estate with a focus on luxury, integrity, and unparalleled market expertise.
            </p>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h4 className="text-white font-marcellus text-xl uppercase tracking-widest border-b border-primary/30 pb-4 inline-block">Contact Us</h4>
              <div className="space-y-4">
                <a href="tel:303.931.8080" className="flex items-center gap-3 text-secondary/80 hover:text-white transition-colors group">
                  <Phone size={18} className="text-primary group-hover:scale-110 transition-transform" />
                  <span className="tracking-widest">303.931.8080</span>
                </a>
                <a href="mailto:laura.levy@cbrealty.com" className="flex items-center gap-3 text-secondary/80 hover:text-white transition-colors group">
                  <Mail size={18} className="text-primary group-hover:scale-110 transition-transform" />
                  <span className="tracking-widest break-all">laura.levy@cbrealty.com</span>
                </a>
              </div>
              <div className="flex items-center gap-4 pt-4">
                {[Facebook, Twitter, Youtube, Linkedin, Instagram].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-300">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-marcellus text-xl uppercase tracking-widest border-b border-primary/30 pb-4 inline-block">Locations</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-secondary/80">
                  <MapPin size={18} className="text-primary mt-1 shrink-0" />
                  <div>
                    <p className="text-white text-sm font-medium mb-1">Lyons Office</p>
                    <p className="text-xs font-light leading-relaxed">441 Main St, Lyons, CO 80540</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-secondary/80">
                  <MapPin size={18} className="text-primary mt-1 shrink-0" />
                  <div>
                    <p className="text-white text-sm font-medium mb-1">Boulder Mailing</p>
                    <p className="text-xs font-light leading-relaxed">2700 Canyon Blvd STE 200, Boulder, CO 80302</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Accessibility Statement */}
        <div className="bg-white/5 p-8 border border-white/5 mb-16">
          <p className="text-[11px] text-white/40 leading-relaxed text-center font-light uppercase tracking-widest">
            Laura Levy is committed to providing an accessible website. If you have difficulty accessing content, have difficulty viewing a file on the website, or notice any accessibility problems, please contact us at 303.931.8080 to specify the nature of the accessibility issue and any assistive technology you use. We strive to provide the content you need in the format you require.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <Image src="https://lauralevy.com/wp-content/themes/lauralevy.com/images/ftr-logo-01-o.png" alt="Logo 1" width={80} height={50} className="h-10 w-auto" />
            <Image src="https://lauralevy.com/wp-content/themes/lauralevy.com/images/ftr-logo-01-o-w.png" alt="Logo 2" width={80} height={50} className="h-10 w-auto" />
            <Image src="https://lauralevy.com/wp-content/uploads/2023/01/International-Socient-of-Excellence.png" alt="Logo 3" width={50} height={50} className="h-10 w-auto" />
          </div>

          <div className="text-center md:text-right">
            <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-2">
              © 2026 Laura Levy. All rights reserved.
            </p>
            <div className="flex items-center justify-center md:justify-end gap-4 text-[10px] text-white/50 uppercase tracking-widest">
              <Link href="#" className="hover:text-primary transition-colors">Sitemap</Link>
              <span>|</span>
              <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <span>|</span>
              <span className="text-white/20">Design by Agent Image</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
