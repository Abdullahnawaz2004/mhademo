import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { SlideIn } from '../../components/ui';

export const Contact = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const handleConnectSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
          message: '✓ ENQUIRY SUBMITTED SUCCESSFULLY. OUR SALES & EXPORT DIRECTORS WILL CONTACT YOU PROMPTLY.',
        });
        form.reset();
      } else {
        setStatus({
          type: 'error',
          message: '✕ TRANSMISSION ERROR. PLEASE TRY AGAIN OR EMAIL INFO@MHAINDUSTRY.COM DIRECTLY.',
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({
        type: 'error',
        message: '✕ NETWORK ERROR OCCURRED. PLEASE REACH OUT VIA WHATSAPP (+92 320 635 8849) OR EMAIL.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-forge-black relative overflow-hidden diagonal-cut-top">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/contact.webp"
          className="w-full h-full object-cover brightness-[0.5] contrast-110"
          alt="Contact MHA Tactical Equipment Manufacturer"
          loading="lazy"
          decoding="async"
        />
        {/* Subtle Brand Tint */}
        <div className="absolute inset-0 bg-amber-fire/10 mix-blend-overlay" />
        {/* Dark Gradient for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-forge-black via-forge-black/60 to-forge-black opacity-80" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-2 gap-24">
        <SlideIn from="left">
          <div className="pt-4 md:pt-0">
            <h2 className="text-5xl md:text-7xl mb-8 leading-tight">
              CONNECT <br />
              <span className="text-amber-fire">DIRECTLY.</span>
            </h2>
            <p className="font-mono text-white-pure font-bold text-sm md:text-lg tracking-widest uppercase mb-16 leading-relaxed">
              ESTABLISH A SECURE LINE FOR MANUFACTURING INQUIRIES AND BLUEPRINT SUBMISSIONS.
            </p>

            <div className="space-y-12">
              <div className="flex gap-6 relative">
                <div className="w-12 h-12 flex items-center justify-center border border-amber-fire/30 rounded-full text-amber-fire flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div className="flex-1">
                  <span className="spec-label block mb-1">PHONE LINE</span>
                  <a href="https://wa.me/923206358849" target="_blank" rel="noopener noreferrer" className="font-mono text-white-pure hover:text-amber-fire transition-colors block w-fit">+92 320 635 8849</a>
                  <div className="absolute top-1/2 left-0 w-full h-[1px] border-t border-dashed border-white/10 -z-1" />
                </div>
              </div>
              <div className="flex gap-6 relative">
                <div className="w-12 h-12 flex items-center justify-center border border-amber-fire/30 rounded-full text-amber-fire flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div className="flex-1">
                  <span className="spec-label block mb-1">EMAIL NODES</span>
                  <div className="font-mono text-white-pure flex flex-col gap-1">
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sales@mhaindustry.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-fire transition-colors w-fit">sales@mhaindustry.com</a>
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=Info@mhaindustry.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-fire transition-colors w-fit">Info@mhaindustry.com</a>
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mhatactical@gmail.com" target="_blank" rel="noopener noreferrer" className="hover:text-amber-fire transition-colors w-fit">mhatactical@gmail.com</a>
                  </div>
                  <div className="absolute top-1/2 left-0 w-full h-[1px] border-t border-dashed border-white/10 -z-1" />
                </div>
              </div>
              <div className="flex gap-6 relative">
                <div className="w-12 h-12 flex items-center justify-center border border-amber-fire/30 rounded-full text-amber-fire">
                  <MapPin size={20} />
                </div>
                <div className="flex-1">
                  <span className="spec-label block mb-1">OPERATIONS HQ</span>
                  <p className="font-mono text-white-pure">Paris Road, Sialkot 51310, Pakistan</p>
                  <div className="absolute top-1/2 left-0 w-full h-[1px] border-t border-dashed border-white/10 -z-1" />
                </div>
              </div>
              {!isPakistan && (
                <div className="flex gap-6 relative">
                  <div className="w-12 h-12 flex items-center justify-center border border-amber-fire/30 rounded-full text-amber-fire">
                    <MapPin size={20} />
                  </div>
                  <div className="flex-1">
                    <span className="spec-label block mb-1">LIAISON OFFICE USA</span>
                    <p className="font-mono text-white-pure">10188 Fabled Waters Court, Spring Valley, CA 91977</p>
                    <div className="absolute top-1/2 left-0 w-full h-[1px] border-t border-dashed border-white/10 -z-1" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </SlideIn>

        <SlideIn from="right">
          <div className="bg-forge-black/80 backdrop-blur-md border border-white/10 p-12 relative overflow-hidden h-full">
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

            <form onSubmit={handleConnectSubmit} className="space-y-10">
              <input type="text" name="botcheck" className="sr-only" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
              <input type="text" name="name" className="blueprint-input" placeholder="CLIENT NAME" required />
              <input type="email" name="email" className="blueprint-input" placeholder="CONTACT EMAIL" required />
              <input type="tel" name="phone" className="blueprint-input" placeholder="CONTACT NUMBER / PHONE" required />
              <input type="text" name="country" className="blueprint-input" placeholder="COUNTRY" required />
              <input type="text" name="subject" className="blueprint-input" placeholder="SUBJECT / PROJECT CODE" required />
              <textarea name="message" className="blueprint-input min-h-[150px]" placeholder="DETAILED SCHEMATIC DESCRIPTION..." required />
              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-industrial w-full group ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <span className="flex items-center justify-center gap-3">
                  {isSubmitting ? 'SENDING ENQUIRY...' : 'SEND ENQUIRY →'}
                </span>
              </button>
            </form>
          </div>
        </SlideIn>
      </div>
    </section>
  );
};

export const ContactSection = Contact;
