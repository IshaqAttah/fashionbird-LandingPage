import { Star } from 'lucide-react';
import React from 'react'

const CustomerMarqueeStrip = () => {

    const marqueeItems = [
        "50,000 App Downloads",
        "Virtual Try-On Feature",
        "Exclusive App Deals",
        "Fast Delivery",
        "4.9 Star Rating",
    ];

    const row = [...marqueeItems, ...marqueeItems, ...marqueeItems]

  return (
    <>
        <div style={{overflow: 'hidden', padding: '0.75rem', background: '#C1442E'}}>
            <div className='animate-marquee' style={{display: 'flex', gap: '32px', whiteSpace: 'nowrap'}}>
                {[...row, ...row].map((item, i) => (
                    <span key={i} style={{display: 'flex', justifyItems: 'center', gap: '8px',
                        fontSize: '12px', fontWeight: '600', color: '#FDF4F3'
                    }}>
                        <Star size={13} fill='#FDF4F3' color='#FDF4F3'/>
                        {item}
                    </span>
                ))}
            </div>
            <style>
                {`
                    @keyframes marquee { from {transform: translateX(0);} to { transform: translateX(-50%);}}
                    .animate-marquee { animation: marquee 28s linear infinite; width: max-content;}
                `}
            </style>
        </div>
    </>
  )
}

export default CustomerMarqueeStrip