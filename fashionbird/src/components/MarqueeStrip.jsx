import { Star, Check } from 'lucide-react';
import React, { useState } from 'react'

const MarqueeStrip = ({mode}) => {

  const customer = [
    {
      text: "50,000 App Downloads",
      icon: Star,
    },
    {
      text: "Virtual Try-On Feature",
      icon: Star,
    },
    {
      text: "Exclusive App Deals",
      icon: Star,
    },
    {
      text: "Fast Delivery",
      icon: Star,
    },
    {
      text: "4.9 Star Rating",
      icon: Star,
    },
  ];

  const vendor = [
  {
    text: "Free for all Fashionbird vendors",
    icon: Check,
  },
  {
    text: "Sync with your web dashboard in real time",
    icon: Check,
  },
  {
    text: "Available on iOS and Android",
    icon: Check,
  },
  {
    text: "No extra login required",
    icon: Check,
  },
  {
    text: "Upload unlimited products",
    icon: Check,
  },
];

const row = 
    mode === 'customer' ? [...customer, ...customer, ...customer]
    : [...vendor, ...vendor, ...vendor]

  return (
    <div className={`overflow-hidden py-3 ${mode === 'customer' ? 'bg-brand' : 'bg-white text-black'}`}>
      <div className="flex gap-8 whitespace-nowrap animate-marquee">
        {[...row, ...row].map(({text, icon: Icon}, i ) => (
          <span key={i} className={`flex items-center gap-4 text-sm border-r border-white/20 pr-6 ${mode === 'customer' ? 'text-[#ffe4d8]' : 'text-[#000]'}`}>
            <Icon size={16} fill={`${mode === 'customer' ? "#ffe4d8" : '#C1442E'}`} color={`${mode === 'customer' ? "#ffe4d8" : '#C1442E'}`} />
            {text}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 60s linear infinite; width: max-content; }
      `}</style>
    </div>
  )
}

export default MarqueeStrip