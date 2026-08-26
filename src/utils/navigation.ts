import React from 'react';

export const handleGlobalNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
  const element = document.getElementById(id.replace('#', ''));
  if (element && (window.location.pathname === '/' || window.location.pathname === '')) {
    e.preventDefault();
    const offset = 80;
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - offset;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  }
};
