'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Maximize, Bed, Bath, ArrowRight, Home } from 'lucide-react';

interface PropertyProps {
  id: string;
  title: string;
  address: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  type: string;
  status: string;
  imageUrl: string;
}

export default function PropertyCard({ property }: { property: PropertyProps }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-black/5"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={property.imageUrl}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Status Badge */}
        <div className="absolute top-4 right-4 z-10">
          <div className="relative px-6 py-2 bg-gold-gradient text-white text-xs font-semibold uppercase tracking-widest shadow-lg">
            {property.status}
          </div>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex flex-col justify-center p-8 text-white">
          <h3 className="text-xl font-marcellus mb-2">{property.title}</h3>
          <p className="text-sm text-secondary uppercase tracking-widest mb-6">{property.address}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-2">
              <Bed size={16} className="text-primary" />
              <span className="text-sm font-light">{property.beds} Beds</span>
            </div>
            <div className="flex items-center gap-2">
              <Bath size={16} className="text-primary" />
              <span className="text-sm font-light">{property.baths} Baths</span>
            </div>
            <div className="flex items-center gap-2">
              <Maximize size={16} className="text-primary" />
              <span className="text-sm font-light">{property.sqft} Sq. Ft.</span>
            </div>
            <div className="flex items-center gap-2">
              <Home size={16} className="text-primary" />
              <span className="text-sm font-light">{property.type}</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-auto">
            <span className="text-2xl font-marcellus text-primary">{property.price}</span>
            <button className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold hover:text-primary transition-colors">
              View Details <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Info Container (Visible by default) */}
      <div className="p-6 text-center group-hover:opacity-0 transition-opacity duration-300">
        <h3 className="text-lg font-marcellus text-black mb-2 truncate">{property.title}</h3>
        <p className="text-xl font-marcellus text-primary">{property.price}</p>
      </div>
    </motion.div>
  );
}
