import React, { memo } from 'react';

export const ScrambleText = memo(({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) => {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            marginRight: '0.25em',
            animation: `heroWordFadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) ${delay + i * 0.04}s both`,
          }}
          className="last:mr-0 transform-gpu"
        >
          {word}
        </span>
      ))}
    </span>
  );
});

// Smooth cubic-bezier easing — feels silky and premium
