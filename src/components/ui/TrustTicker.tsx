import React, { memo } from 'react';
import { Shield } from 'lucide-react';

const TRUST_TICKER_ITEMS = [
  "TACTICAL GEAR MANUFACTURER USA",
  "MIL-SPEC MANUFACTURING",
  "YOUR TENDER & CONTRACT MANUFACTURER",
  "TACTICAL GEAR OEM MANUFACTURER",
  "MILITARY GEAR MANUFACTURER",
  "24/7 OPERATIONAL SUPPORT",
  "LAW ENFORCEMENT & POLICE GEAR"
];

export const TrustTicker = memo(() => {
  return (
    <div className="flex h-full items-center overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee-fast">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-12 items-center px-6">
            {TRUST_TICKER_ITEMS.map((item, idx) => (
              <span key={idx} className="text-[10px] font-mono font-bold tracking-[0.2em] text-forge-black uppercase flex items-center gap-4">
                <Shield size={10} /> {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
});

