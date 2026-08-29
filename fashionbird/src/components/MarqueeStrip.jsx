import React from 'react'

const MarqueeStrip = () => {
const marqueeItems = [
      "50,000 App Downloads",
      "Virtual Try-On Feature",
      "Exclusive App Deals",
      "Fast Delivery",
      "4.9 Star Rating",
    ];
  const row = [...marqueeItems, ...marqueeItems, ...marqueeItems];
  return (
    <div className="overflow-hidden py-3" style={{ background: C.brick }}>
      <div className="flex gap-8 whitespace-nowrap animate-marquee">
        {[...row, ...row].map((item, i) => (
          <span key={i} className="flex items-center gap-2 text-sm font-semibold" style={{ color: "#ffe4d8" }}>
            <Star size={13} fill="#ffe4d8" color="#ffe4d8" />
            {item}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 28s linear infinite; width: max-content; }
      `}</style>
    </div>
  )
}

export default MarqueeStrip