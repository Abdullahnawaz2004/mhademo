import React, { useState } from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';

export const QuoteForm = ({ isDrawer = false, productName = "" }: { isDrawer?: boolean, productName?: string }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const handleQuoteSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Honeypot check
    if (data.botcheck) {
      console.log('Bot detected!');
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const resData = await response.json().catch(() => ({}));

      if (response.ok && resData.success !== false) {
        setStatus({
          type: 'success',
          message: '✓ ENQUIRY TRANSMITTED SUCCESSFULLY. OUR DEFENSE EXPORT TEAM WILL RESPOND WITHIN 24 HOURS.',
        });
        form.reset();
      } else {
        setStatus({
          type: 'error',
          message: '✕ TRANSMISSION FAILED. PLEASE VERIFY DETAILS AND RETRY OR CONTACT INFO@MHAINDUSTRY.COM',
        });
      }
    } catch (error) {
      console.error('Error submitting quote request:', error);
      setStatus({
        type: 'error',
        message: '✕ NETWORK ERROR OCCURRED. PLEASE TRY AGAIN OR REACH OUT DIRECTLY VIA WHATSAPP (+92 320 635 8849).',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`${isDrawer ? 'p-0' : 'bg-steel-dark/30 border border-white/5 p-8 md:p-16 backdrop-blur-md'} relative overflow-hidden`}>
      {!isDrawer && (
        <>
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-fire/30" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-fire/30" />
        </>
      )}

      {status.type && (
        <div
          className={`mb-8 p-5 border text-xs font-mono tracking-widest uppercase flex items-center gap-3 ${
            status.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-400'
              : 'border-red-500/40 bg-red-950/30 text-red-400'
          }`}
        >
          <span>{status.message}</span>
        </div>
      )}

      <form className="space-y-8" onSubmit={handleQuoteSubmit}>
        <input type="text" name="botcheck" className="sr-only" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
        <div className={`grid grid-cols-1 ${isDrawer ? 'gap-6' : 'md:grid-cols-2 gap-10'}`}>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">CLIENT NAME</label>
            <input type="text" name="client_name" className="blueprint-input py-3" placeholder="Enter Full Name" required />
          </div>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">CLIENT EMAIL</label>
            <input type="email" name="email" className="blueprint-input py-3" placeholder="Email Address" required />
          </div>
        </div>

        <div className={`grid grid-cols-1 ${isDrawer ? 'gap-6' : 'md:grid-cols-2 gap-10'}`}>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">CONTACT NUMBER</label>
            <input type="tel" name="phone" className="blueprint-input py-3" placeholder="+1 (555) 000-0000" required />
          </div>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">COUNTRY</label>
            <input type="text" name="country" className="blueprint-input py-3" placeholder="Country / Territory" required />
          </div>
        </div>

        <div className={`grid grid-cols-1 ${isDrawer ? 'gap-6' : 'md:grid-cols-2 gap-10'}`}>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">PROJECT NAME / ID</label>
            <input type="text" name="project_name" className="blueprint-input py-3" placeholder="e.g. TACTICAL VEST V2" defaultValue={productName} />
          </div>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">COMPANY / ORGANIZATION</label>
            <input type="text" name="company_name" className="blueprint-input py-3" placeholder="Company Name or Defense Entity" />
          </div>
        </div>

        <div className={`grid grid-cols-1 ${isDrawer ? 'gap-6' : 'md:grid-cols-2 gap-10'}`}>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">PROJECT SECTOR</label>
            <div className="relative">
              <select name="sector" className="blueprint-input py-3 appearance-none bg-forge-black w-full cursor-pointer">
                <option value="Military & Defense">Military & Defense</option>
                <option value="Law Enforcement & Police">Law Enforcement & Police</option>
                <option value="EMS & First Responder">EMS & First Responder</option>
                <option value="Commercial Tactical Brand">Commercial Tactical Brand</option>
                <option value="Wholesale Distributor">Wholesale Distributor</option>
              </select>
              <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-amber-fire/40 pointer-events-none" size={14} />
            </div>
          </div>
          <div className="space-y-3">
            <label className="spec-label block text-[10px]">TARGET QUANTITY</label>
            <input type="number" name="quantity" className="blueprint-input py-3" placeholder="100" />
          </div>
        </div>

        <div className="space-y-3">
          <label className="spec-label block text-[10px]">PRIMARY MATERIAL</label>
          <div className="relative">
            <select name="material" className="blueprint-input py-3 appearance-none bg-forge-black w-full cursor-pointer">
              <option>CORDURA® 500D</option>
              <option>CORDURA® 1000D</option>
              <option>NYLON 600D MIL-SPEC</option>
              <option>LASER CUT LAMINATE NYLON</option>
              <option>RIPSTOP COMBAT FABRIC</option>
              <option>CUSTOM MATERIAL SPECIFICATION</option>
            </select>
            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-amber-fire/40 pointer-events-none" size={14} />
          </div>
        </div>

        <div className="space-y-3">
          <label className="spec-label block text-[10px]">DETAILED SPECIFICATIONS</label>
          <textarea name="specifications" className="blueprint-input min-h-[140px] py-4" placeholder="Dimensions, color requirements, hardware specs, private label embroidery, velocity patch details..." />
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`group relative inline-flex items-center justify-center gap-4 bg-amber-fire text-forge-black font-mono text-[11px] uppercase tracking-[0.2em] px-10 py-4 font-bold transition-all overflow-hidden w-full ${
              isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-[0_0_40px_rgba(255,106,0,0.4)]'
            }`}
          >
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            {isSubmitting ? 'TRANSMITTING SPECIFICATIONS...' : 'TRANSMIT SPECIFICATIONS'}
            <ArrowRight size={16} />
          </button>
        </div>
      </form>
    </div>
  );
};
