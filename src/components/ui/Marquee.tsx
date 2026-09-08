import React, { memo } from 'react';

const MARQUEE_ITEMS = [
  "TACTICAL GEAR MANUFACTURER",
  "TACTICAL GEAR MANUFACTURER USA",
  "TACTICAL GEAR OEM MANUFACTURER",
  "TACTICAL GEAR SUPPLIER",
  "MILITARY GEAR MANUFACTURER",
  "MILITARY EQUIPMENT MANUFACTURER",
  "TACTICAL EQUIPMENT SUPPLIER",
  "TACTICAL GEAR WHOLESALE",
  "PRIVATE LABEL TACTICAL GEAR",
  "CUSTOM TACTICAL GEAR MANUFACTURER",
  "TACTICAL BAGS MANUFACTURER",
  "TACTICAL VEST MANUFACTURER",
  "MILITARY UNIFORM MANUFACTURER",
  "POLICE GEAR MANUFACTURER",
  "LAW ENFORCEMENT GEAR MANUFACTURER",
  "TACTICAL POUCH MANUFACTURER",
  "TACTICAL BACKPACK MANUFACTURER",
  "MOLLE POUCH MANUFACTURER",
  "MIL-SPEC MANUFACTURING",
];

export const Marquee = memo(() => {
  return (
    <div className="bg-brand-accent py-1 relative z-20 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* 2 repetitions is sufficient for a seamless CSS loop */}
        {[0, 1].map((i) => (
          <div key={i} className="flex gap-12 items-center flex-shrink-0">
            {MARQUEE_ITEMS.map((item, idx) => (
              <span key={idx} className="marquee-item text-brand-black/90 font-mono text-xs font-bold tracking-widest uppercase">
                {item} <span className="opacity-30">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 55s linear infinite;
          will-change: transform;
        }
      `}</style>
    </div>
  );
});




