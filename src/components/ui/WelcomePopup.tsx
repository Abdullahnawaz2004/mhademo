import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

export const WelcomePopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasShown = sessionStorage.getItem('welcome_popup_shown');
    if (hasShown) return;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const cleanup = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      ['scroll', 'mousemove', 'touchstart', 'keydown'].forEach(event => {
        window.removeEventListener(event, showPopup);
      });
    };

    const showPopup = () => {
      cleanup();
      if (sessionStorage.getItem('welcome_popup_shown')) return;
      sessionStorage.setItem('welcome_popup_shown', 'true');
      setIsOpen(true);
    };

    ['scroll', 'touchstart', 'keydown'].forEach(event => {
      window.addEventListener(event, showPopup, { passive: true, once: true });
    });

    timer = setTimeout(showPopup, 6000);

    return cleanup;
  }, []);

  const handleClose = () => {
    sessionStorage.setItem('welcome_popup_shown', 'true');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px] transition-opacity duration-300 cursor-pointer"
      onClick={handleClose}
    >
      <div
        className="relative flex items-center justify-center max-w-[95vw] max-h-[90vh] transform-gpu cursor-default"
        style={{
          animation: 'slideInFade 0.3s cubic-bezier(0.16, 1, 0.3, 1) both',
          '--slide-x': '0px',
          '--slide-y': '20px',
        } as React.CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black text-white hover:bg-[#ff6600] hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#ff6600] shadow-lg"
          aria-label="Close popup"
        >
          <X size={20} />
        </button>
        
        {/* Image container */}
        <Link 
          to="/contact" 
          className="block rounded-xl overflow-hidden shadow-2xl bg-transparent"
          onClick={handleClose}
        >
          <img 
            src="/qw12aw.jpeg" 
            alt="MHA Tactical Exhibiting at Shot Show 2027 Booth #60608" 
            className="w-auto h-auto max-w-[95vw] max-h-[90vh] object-contain"
            width="677"
            height="846"
            loading="lazy"
            decoding="async"
          />
        </Link>
      </div>
    </div>
  );
};
