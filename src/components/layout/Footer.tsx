import React from 'react';
import {
  Shield, MapPin, Mail, Phone, ChevronUp, Facebook, Instagram, Linkedin
} from 'lucide-react';

export const Footer = ({ isPakistan = false, isUS = false }: { isPakistan?: boolean; isUS?: boolean }) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-forge-black pt-20 md:pt-32 pb-16 relative overflow-hidden border-t border-steel-gray/10">
      {/* Massive Watermark */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full text-[15vw] font-display text-white-pure opacity-[0.03] leading-none pointer-events-none select-none hidden md:block"
        style={{ contentVisibility: 'hidden' }}
      >
        MHA INDUSTRY
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* 4-Column Layout with Left-Aligned Text */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-16 text-left">
          {/* Column 1: Logo & Tagline */}
          <div className="text-left">
            <a href="https://www.mhaindustry.com/" className="inline-block mb-6">
              <img
                src="/logo.webp"
                alt="MHA Industry Tactical Gear Manufacturer Sialkot Pakistan"
                width={320}
                height={80}
                loading="lazy"
                decoding="async"
                className="h-20 w-auto object-contain opacity-100"
                style={{
                  imageRendering: 'auto',
                  filter: 'drop-shadow(0 0 14px rgba(255, 115, 0, 0.55))'
                }}
              />
            </a>
            <p className="font-sans text-slate-300 font-normal text-base tracking-wide leading-relaxed">
              Your Satisfaction. our priority.
            </p>
          </div>

          {/* Column 2: CONTACT US */}
          <div className="text-left">
            <span className="font-mono text-xs md:text-sm text-amber-fire font-bold tracking-widest block mb-6 uppercase">
              CONTACT US
            </span>
            <ul className="space-y-4 text-slate-300 font-sans text-sm leading-relaxed">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-fire shrink-0 mt-1" strokeWidth={1.75} />
                <div className="space-y-0.5">
                  <p>MHA Industry</p>
                  <p>Paris Road</p>
                  <p>51310 Sialkot</p>
                  <p>Pakistan</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-amber-fire shrink-0" strokeWidth={1.75} />
                <a
                  href="https://wa.me/923206358849"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-fire transition-colors"
                >
                  +92 320 635 8849
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-amber-fire shrink-0" strokeWidth={1.75} />
                <a
                  href="mailto:sales@mhaindustry.com"
                  className="hover:text-amber-fire transition-colors"
                >
                  sales@mhaindustry.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: ABOUT US */}
          <div className="text-left">
            <span className="font-mono text-xs md:text-sm text-amber-fire font-bold tracking-widest block mb-6 uppercase">
              ABOUT US
            </span>
            <ul className="space-y-3 list-disc list-outside pl-4 text-slate-300 font-sans text-sm leading-relaxed marker:text-amber-fire">
              <li>
                With over 30 years of experience in design and manufacturing of tactical garments and equipment, we at MHA Industry are ready to assist you.
              </li>
              <li>
                We are an ISO certified company with high standards and quality control.
              </li>
              <li>
                If you have any questions, please contact us, and we will do our best to help you out.
              </li>
            </ul>
          </div>

          {/* Column 4: FOLLOW US */}
          <div className="text-left">
            <span className="font-mono text-xs md:text-sm text-amber-fire font-bold tracking-widest block mb-6 uppercase">
              FOLLOW US
            </span>
            <div className="flex flex-wrap gap-3 items-center">
              <a
                href="https://www.facebook.com/share/18yAc7sx7x/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow MHA Industry on Facebook"
                className="w-10 h-10 rounded-full border border-steel-gray/30 bg-steel-dark/40 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire hover:bg-amber-fire/10 transition-all"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/mha_tactical?igsh=MTcxajZoa3dqdG9uNg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow MHA Industry on Instagram"
                className="w-10 h-10 rounded-full border border-steel-gray/30 bg-steel-dark/40 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire hover:bg-amber-fire/10 transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow MHA Industry on X (Twitter)"
                className="w-10 h-10 rounded-full border border-steel-gray/30 bg-steel-dark/40 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire hover:bg-amber-fire/10 transition-all"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow MHA Industry on LinkedIn"
                className="w-10 h-10 rounded-full border border-steel-gray/30 bg-steel-dark/40 flex items-center justify-center text-steel-gray hover:border-amber-fire hover:text-amber-fire hover:bg-amber-fire/10 transition-all"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* OEM & IP Disclaimer — static, centered, at bottom */}
        <div className="border-t border-steel-gray/10 pt-10 mb-8">
          <div className="max-w-4xl mx-auto text-center px-4 py-6 border border-amber-fire/20 bg-steel-dark/20">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield size={14} className="text-amber-fire shrink-0" />
              <span className="font-mono text-[11px] text-amber-fire uppercase tracking-[0.3em] font-bold">
                OEM &amp; INTELLECTUAL PROPERTY DISCLAIMER
              </span>
            </div>
            <p className="font-mono text-[11px] text-slate-200 uppercase tracking-wider leading-relaxed font-light">
              As an Original Equipment Manufacturer (OEM), we produce all goods strictly according to our clients' specifications, designs, and approvals. We do not hold liability for any copyright, trademark, or intellectual property infringements related to custom-manufactured products; all intellectual property compliance remains the sole responsibility of the customer. Clients must verify and secure all necessary rights and permissions before finalizing orders and production.
            </p>
          </div>
        </div>

        {/* Bottom Bar with Copyright */}
        <div className="border-t border-steel-gray/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-6 pr-14 md:pr-16">
          <p className="font-mono text-[11px] text-slate-300 uppercase tracking-widest text-left">
            © MHA INDUSTRY {new Date().getFullYear()} — ALL RIGHTS RESERVED
          </p>
        </div>
      </div>

      {/* Floating Element: Circular Scroll to Top button anchored to bottom right of footer */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-11 h-11 rounded-full border border-steel-gray/30 bg-steel-dark/80 hover:bg-amber-fire hover:border-amber-fire text-steel-gray hover:text-forge-black flex items-center justify-center transition-all duration-300 shadow-xl group cursor-pointer z-20"
      >
        <ChevronUp size={20} className="transition-transform group-hover:-translate-y-0.5" />
      </button>
    </footer>
  );
};
