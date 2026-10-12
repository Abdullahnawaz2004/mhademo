import React, { memo } from 'react';

export const SectionReveal = memo(({ children }: { children: React.ReactNode }) => {
  return (
    <div className="transform-gpu">
      {children}
    </div>
  );
});

export const SlideIn = ({
  children,
  from = "left",
  delay = 0,
  className = "",
  onLoad = false,
}: {
  children: React.ReactNode;
  from?: "left" | "right" | "top" | "bottom";
  delay?: number;
  className?: string;
  onLoad?: boolean;
  [key: string]: any;
}) => {
  const xOffset = from === "left" ? "-40px" : from === "right" ? "40px" : "0px";
  const yOffset = from === "top" ? "-30px" : from === "bottom" ? "30px" : "0px";

  return (
    <div
      style={{
        animation: `slideInFade 0.45s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s both`,
        '--slide-x': xOffset,
        '--slide-y': yOffset,
      } as React.CSSProperties}
      className={`${className} transform-gpu`}
    >
      {children}
    </div>
  );
};






// Uses motion's built-in scroll tracking — zero JS scroll listeners, GPU smooth
