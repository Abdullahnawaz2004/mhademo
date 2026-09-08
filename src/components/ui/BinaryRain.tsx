import React, { memo } from 'react';

// Static columns — generated once, never re-rendered
const COLUMNS = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  left: 5 + i * 9.5,
  delay: (i * 0.37).toFixed(2),
  duration: (2.8 + (i % 4) * 0.6).toFixed(2),
  chars: ['0','1','[',']','X','Y','0','1','X','0','1','Y'],
}));

// BinaryStream: pure CSS animation — zero JS overhead, zero re-renders
const BinaryStream = memo(({ left, delay, duration, chars }: { left: number; delay: string; duration: string; chars: string[] }) => (
  <div
    className="absolute top-0 flex flex-col font-mono text-[9px] text-amber-fire font-bold leading-none tracking-widest pointer-events-none"
    style={{
      left: `${left}%`,
      opacity: 0.18,
      animation: `binaryDrop ${duration}s linear ${delay}s infinite`,
      willChange: 'transform',
    }}
  >
    {chars.map((char, index) => (
      <span key={index} style={{ opacity: 1 - index * 0.08 }}>{char}</span>
    ))}
  </div>
));

export const BinaryRain = memo(() => (
  <>
    <style>{`
      @keyframes binaryDrop {
        0%   { transform: translateY(-120%); }
        100% { transform: translateY(110vh); }
      }
    `}</style>
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {COLUMNS.map((col) => (
        <BinaryStream key={col.id} left={col.left} delay={col.delay} duration={col.duration} chars={col.chars} />
      ))}
    </div>
  </>
));

// Re-export as BinaryStream for backward compat
export { BinaryStream };
