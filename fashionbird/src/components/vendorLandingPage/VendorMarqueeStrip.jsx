import { Check, Star } from 'lucide-react';
import React from 'react'

const VendorMarqueeStrip = () => {

    const marqueeItems = [
        "Free for all Fashionbird vendors",
        "Sync with your web dashboard in real time",
        "Available on iOS and Android",
        "No extra login required",
        "Upload unlimited products.",
    ];

    const row = [...marqueeItems, ...marqueeItems, ...marqueeItems]

  return (
    <>
        <div style={{overflow: 'hidden', padding: '0.75rem', background: '#ffffff'}}>
            <div className='animate-marquee' style={{display: 'flex', gap: '32px', whiteSpace: 'nowrap'}}>
                {[...row, ...row].map((item, i) => (
                    <span key={i} style={{display: 'flex', justifyItems: 'center', gap: '8px',
                        fontSize: '12px', fontWeight: '300', color: '#000000'
                    }}>
                        {/* <Star size={13} fill='#FDF4F3' color='#FDF4F3'/> */}
                        <Check size={15} color='#C1442E'/>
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

export default VendorMarqueeStrip