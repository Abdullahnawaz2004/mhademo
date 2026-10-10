import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export const WelcomePopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasShown = sessionStorage.getItem('welcome_popup_shown');
    
    if (!hasShown) {
      const showPopup = () => {
        setIsOpen(true);
        sessionStorage.setItem('welcome_popup_shown', 'true');
        ['scroll', 'mousemove', 'touchstart', 'keydown'].forEach(event => {
          window.removeEventListener(event, showPopup);
        });
      };
      
      ['scroll', 'mousemove', 'touchstart', 'keydown'].forEach(event => {
        window.addEventListener(event, showPopup, { passive: true, once: true });
      });
      
      const timer = setTimeout(showPopup, 5000);
      
      return () => {
        clearTimeout(timer);
        ['scroll', 'mousemove', 'touchstart', 'keydown'].forEach(event => {
          window.removeEventListener(event, showPopup);
        });
      };
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative flex items-center justify-center max-w-[95vw] max-h-[90vh]"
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
            <a 
              href="/contact" 
              className="block rounded-xl overflow-hidden shadow-2xl bg-transparent"
              onClick={handleClose}
            >
              {/* 
                Make sure to add the image to your public folder 
                and name it 'qw12aw.jpeg' (or update the path below)
              */}
              <img 
                src="/qw12aw.jpeg" 
                alt="MHA Tactical Exhibiting at Shot Show 2027 Booth #60608" 
                className="w-auto h-auto max-w-[95vw] max-h-[90vh] object-contain"
                width="677"
                height="846"
                loading="lazy"
                decoding="async"
              />
            </a>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
