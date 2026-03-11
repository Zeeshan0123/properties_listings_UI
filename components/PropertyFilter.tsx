'use client';

import React from 'react';
import { Search } from 'lucide-react';

export default function PropertyFilter() {
  return (
    <div className="bg-white py-12 px-4 shadow-sm relative z-40 -mt-10 max-w-6xl mx-auto border border-black/5">
      <div className="container mx-auto">
        <form className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
          <div className="space-y-3">
            <label className="text-xs uppercase tracking-[0.2em] text-primary font-semibold block">
              City / Zip
            </label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search by City/Zip" 
                className="w-full border-b border-black/10 py-3 px-0 focus:outline-none focus:border-primary transition-colors text-lg font-light placeholder:text-black/20"
              />
              <Search className="absolute right-0 top-1/2 -translate-y-1/2 text-black/20" size={20} />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs uppercase tracking-[0.2em] text-primary font-semibold block">
              Price Range
            </label>
            <div className="flex items-center gap-4">
              <input 
                type="text" 
                placeholder="Min" 
                className="w-full border-b border-black/10 py-3 px-0 focus:outline-none focus:border-primary transition-colors text-lg font-light placeholder:text-black/20"
              />
              <span className="text-black/20">—</span>
              <input 
                type="text" 
                placeholder="Max" 
                className="w-full border-b border-black/10 py-3 px-0 focus:outline-none focus:border-primary transition-colors text-lg font-light placeholder:text-black/20"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs uppercase tracking-[0.2em] text-primary font-semibold block">
              Living Space (Sq. Ft.)
            </label>
            <div className="flex items-center gap-4">
              <input 
                type="text" 
                placeholder="Min" 
                className="w-full border-b border-black/10 py-3 px-0 focus:outline-none focus:border-primary transition-colors text-lg font-light placeholder:text-black/20"
              />
              <span className="text-black/20">—</span>
              <input 
                type="text" 
                placeholder="Max" 
                className="w-full border-b border-black/10 py-3 px-0 focus:outline-none focus:border-primary transition-colors text-lg font-light placeholder:text-black/20"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
