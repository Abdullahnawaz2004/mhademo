import React, { useEffect } from 'react';
import { useSEO } from '../hooks/useSEO';
import { ContactSection } from '../components/home/ContactSection';

export const ContactPage = ({ isPakistan = false }: { isPakistan?: boolean }) => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  useSEO({
    title: 'Contact MHA Industry | Tactical Gear Manufacturer Sialkot Pakistan',
    description: 'Get in touch with MHA Industry — a leading tactical gear and military equipment manufacturer based in Sialkot, Pakistan. Contact us for OEM quotes, private label projects, and bulk production inquiries.',
    keywords: 'contact tactical gear manufacturer, MHA Industry contact, Sialkot tactical manufacturer, OEM inquiry Pakistan, military equipment supplier contact, tactical gear quote, bulk order tactical gear, mhatactical@gmail.com',
    canonical: 'https://www.mhaindustry.com/contact',
    ogImage: '/hero-3.webp',

    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Contact MHA Industry | Tactical Gear Manufacturer Sialkot Pakistan",
        "description": "Get in touch with MHA Industry — a leading tactical gear and military equipment manufacturer based in Sialkot, Pakistan. Contact us for OEM quotes, private label projects, and bulk production inquiries.",
        "provider": {
          "@type": "Organization",
          "name": "MHA Industry Tactical Gear Manufacturer",
          "url": "https://www.mhaindustry.com"
        },
        "areaServed": "Worldwide",
        "url": "https://www.mhaindustry.com/contact"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://www.mhaindustry.com/contact" }
        ]
      }
    ],
  });

  return (
    <div className="pt-20 bg-forge-black min-h-screen">
      <ContactSection isPakistan={isPakistan} />
    </div>
  );
};
