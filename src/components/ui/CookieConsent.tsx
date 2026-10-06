import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Cookie } from 'lucide-react';

export const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem('cookie-consent');
    if (!hasConsented) {
      // Small delay to not immediately pop up on load
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 w-full z-[100] p-4 md:p-6 pointer-events-none"
        >
          <div className="max-w-4xl mx-auto bg-forge-black/95 backdrop-blur-md border border-white/10 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl pointer-events-auto rounded-sm relative">
            
            <button 
              onClick={handleDecline}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="flex items-start gap-4 flex-1">
              <div className="w-10 h-10 bg-amber-fire/10 flex items-center justify-center flex-shrink-0 rounded-sm">
                <Cookie size={20} className="text-amber-fire" />
              </div>
              <div>
                <h3 className="text-white-pure font-display text-lg tracking-wide uppercase mb-1">We use cookies</h3>
                <p className="text-steel-gray text-sm leading-relaxed max-w-2xl">
                  We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              <button 
                onClick={handleDecline}
                className="px-6 py-3 border border-white/10 hover:border-white/30 text-white-pure text-xs font-mono uppercase tracking-widest transition-colors w-full sm:w-auto"
              >
                Decline
              </button>
              <button 
                onClick={handleAccept}
                className="px-6 py-3 bg-amber-fire hover:bg-amber-500 text-forge-black text-xs font-mono uppercase font-bold tracking-widest transition-colors w-full sm:w-auto"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
