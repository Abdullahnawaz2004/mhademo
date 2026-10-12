import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const RouteScrollReset = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (typeof window !== 'undefined' && window.scrollY > 0) {
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
      });
    }
  }, [pathname]);
  return null;
};

