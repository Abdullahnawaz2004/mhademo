import React, { useState, useEffect, useRef, FormEvent, useCallback, useMemo, memo } from 'react';
import { Link, NavLink, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, useInView, animate, useMotionValue, useScroll, useMotionValueEvent } from 'motion/react';
import {
  Shield, MapPin, Mail, Phone, Globe, Menu, X, ChevronRight, ChevronLeft, Settings,
  Truck, Zap, Instagram, Facebook, Twitter, Linkedin, Plus, Search, ArrowRight, Factory,
  Target, Box, Activity, Grid, PenTool, Cpu, FileText, Layers, Tag, FlaskConical,
  Crosshair, HeartPulse, Siren, Backpack
} from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { handleGlobalNavClick } from '../utils/navigation';
import { SlideIn } from '../components/ui';


export const BerryAmendmentBlogPost = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  useSEO({
    title: 'Berry Amendment Compliance: What US Government Buyers Need to Know About Overseas Tactical Gear Suppliers | MHA Industry',
    description: 'Comprehensive guide for US government and military buyers on Berry Amendment compliance when sourcing overseas tactical gear. Learn how manufacturers like MHA Industry support compliant procurement.',
    keywords: 'Berry Amendment compliance, overseas tactical gear suppliers, US government tactical gear, DoD procurement compliance, 10 USC 4862, Berry Amendment waiver, DFARS 252.225-7002, tactical gear manufacturer Pakistan, OEM tactical gear US military, compliant overseas supplier',
    canonical: 'https://www.mhaindustry.com/blog/berry-amendment-compliance',
    ogImage: '/hero-1.webp',
  
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Berry Amendment Compliance: What US Government Buyers Need to Know About Overseas Tactical Gear Suppliers | MHA Industry",
        "description": "Comprehensive guide for US government and military buyers on Berry Amendment compliance when sourcing overseas tactical gear. Learn how manufacturers like MHA Industry support compliant procurement.",
        "image": "https://www.mhaindustry.com/hero-1.webp",
        "author": { "@type": "Organization", "name": "MHA Industry Tactical Gear Manufacturer" },
        "publisher": {
          "@type": "Organization",
          "name": "MHA Industry",
          "logo": { "@type": "ImageObject", "url": "https://www.mhaindustry.com/logo.webp" }
        },
        "mainEntityOfPage": "https://www.mhaindustry.com/blog/berry-amendment-compliance"
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.mhaindustry.com" },
          { "@type": "ListItem", "position": 2, "name": "Tactical Blog", "item": "https://www.mhaindustry.com/blog" },
          { "@type": "ListItem", "position": 3, "name": "Berry Amendment Compliance: What US Government Buyers Need to Know About Overseas Tactical Gear Suppliers | MHA Industry", "item": "https://www.mhaindustry.com/blog/berry-amendment-compliance" }
        ]
      }
    ],
  });

  const sections = [
    {
      id: 'what-is-berry',
      title: 'What Is the Berry Amendment?',
      content: `The Berry Amendment (10 U.S.C. § 4862) is a U.S. federal law that restricts the Department of Defense (DoD) from procuring certain items unless they are grown, reprocessed, reused, or produced in the United States. Originally enacted in 1941 to protect American textile and apparel industries, the amendment has evolved significantly and now covers a broad range of tactical and military items including specialty metals, food, textiles, clothing, tents, hand or measuring tools, and most critically for this discussion — fabrics and finished textile goods such as tactical vests, bags, and carriers.\n\nFor US government buyers and contracting officers, this means that before issuing a contract for tactical gear, you must verify the domestic content compliance of any potential vendor — including overseas manufacturers. Failing to do so can result in contract penalties, audit findings, or even suspension of contracting privileges.`
    },
    {
      id: 'who-it-applies',
      title: 'Who Does the Berry Amendment Apply To?',
      content: `The Berry Amendment primarily applies to Department of Defense contracts, but its reach is broader than many assume. It covers:\n\n• Direct DoD procurement contracts for covered items\n• Contracts funded through DoD grants or cooperative agreements\n• Subcontracts under prime DoD contracts where the covered item flows down\n• State and local law enforcement agencies procuring through federal cooperative purchasing programs (such as GSA schedules tied to DoD)\n\nImportantly, the law applies to the prime contractor — meaning if a US-based distributor is sourcing tactical gear from an overseas manufacturer, the legal responsibility for compliance rests with that US distributor. The overseas manufacturer, however, plays a critical role in providing accurate material origin documentation.`
    },
    {
      id: 'covered-items',
      title: 'Covered Items Relevant to Tactical Gear',
      content: `For tactical gear procurement specifically, the following categories are explicitly covered under the Berry Amendment:\n\n• Clothing and textile items (uniforms, base layers, headwear)\n• Tents, tarpaulins, and covers\n• Tactical bags, rucksacks, and backpacks\n• Plate carriers, tactical vests, and load-bearing equipment\n• Webbing, strapping, and MOLLE systems\n• Pouches, holsters, and duty gear constructed from textiles\n\nThe key compliance requirement: the fabric or fiber content must be manufactured in the United States. This means the yarn or fiber must be formed in the US, AND the fabric must be woven, knitted, or otherwise formed in the US, AND the goods must be cut and assembled (sewn) in the US.\n\nThis three-stage domestic production requirement is what makes full Berry Amendment compliance extremely challenging for overseas manufacturers — and why many DoD contracts specifically invoke waivers or exceptions for overseas-sourced goods.`
    },
    {
      id: 'exceptions-waivers',
      title: 'Exceptions and Waivers: Where Overseas Suppliers Fit In',
      content: `The Berry Amendment is not absolute. Congress and the DoD have built in a number of important exceptions and waiver mechanisms that allow for overseas sourcing under specific circumstances:\n\n1. Non-Availability Exception: If the required item cannot be acquired domestically in sufficient quantity, quality, or at a reasonable price, the contracting officer may grant a non-availability exception (DFARS 252.225-7002).\n\n2. Simplified Acquisition Threshold (SAT) Exception: Acquisitions below the simplified acquisition threshold (currently $250,000 for most DoD contracts) are generally exempt from Berry Amendment requirements.\n\n3. Operational Urgency / National Security Exception: In urgent operational scenarios, the Secretary of Defense may waive Berry Amendment requirements if domestic supply cannot meet immediate needs.\n\n4. Foreign Military Sales (FMS): Items procured through FMS channels for allied nations are typically exempt.\n\n5. Trade Agreement Act (TAA) Countries: While Berry Amendment and TAA are separate legal frameworks, certain TAA-designated countries may have preferential trade arrangements that affect compliance analysis — though Berry Amendment compliance is typically more stringent.\n\nFor US government contracting officers working with overseas suppliers like MHA Industry, the non-availability exception is the most commonly invoked pathway — particularly for specialized OEM tactical configurations that do not exist in the domestic supply chain.`
    },
    {
      id: 'dfars-requirements',
      title: 'DFARS Clauses You Need to Know',
      content: `When evaluating overseas tactical gear suppliers, contracting officers must understand several key DFARS (Defense Federal Acquisition Regulation Supplement) clauses:\n\nDFARS 252.225-7002 — "Qualifying Country Sources as Subcontractors": Lists countries with which the US has Reciprocal Defense Procurement Agreements (RDPs). Suppliers from these countries can be treated similarly to domestic sources for certain purposes. Pakistan is not currently a listed qualifying country under this clause.\n\nDFARS 252.225-7012 — "Preference for Certain Domestic Commodities": This is the primary Berry Amendment implementing clause. It lists covered items and requires domestic sourcing unless an exception applies.\n\nDFARS 252.225-7014 — "Preference for Domestic Specialty Metals": While focused on metals, this clause interacts with Berry Amendment compliance in items like zippers, buckles, and hardware used in tactical gear.\n\nContracting officers should include these clauses in solicitations for tactical gear and require vendors — including US distributors sourcing from overseas manufacturers — to certify compliance or properly document applicable exceptions.`
    },
    {
      id: 'overseas-supplier-documentation',
      title: 'What Overseas Suppliers Must Provide for Compliance',
      content: `If you are a US government buyer or prime contractor working with an overseas tactical gear manufacturer, here is the documentation framework you should require:\n\n1. Country of Origin Certification: Detailed declaration specifying where each material component (fabric, webbing, hardware, thread) was manufactured.\n\n2. Material Traceability Records: Certifications from fabric mills and hardware suppliers identifying the country of manufacture — not just country of export.\n\n3. Manufacturing Process Documentation: Evidence of where cutting, sewing, and assembly took place — critical for the three-stage domestic production test.\n\n4. Exception / Waiver Support Documentation: If using a non-availability exception, the overseas supplier should be able to provide written evidence that equivalent domestic production is unavailable or would result in unreasonable cost.\n\n5. ISO Certification & Quality Records: Demonstrating manufacturing quality standards helps justify non-availability exceptions and supports contracting officer determinations.\n\n6. First Article Test Reports: Where applicable, documented proof that products meet military specifications (MIL-SPEC) requirements.\n\nAt MHA Industry, we maintain complete documentation traceability from raw material sourcing through finished product shipment — enabling our US distribution partners to build compliant procurement packages efficiently.`
    },
    {
      id: 'practical-strategies',
      title: 'Practical Procurement Strategies for US Government Buyers',
      content: `Given the complexity of Berry Amendment compliance, here are actionable strategies for US government buyers who need specialized tactical gear capabilities that may not be fully available domestically:\n\nStrategy 1 — Market Research First: Before issuing a solicitation, conduct thorough market research to document whether domestic suppliers can meet your specific requirements. This research forms the foundation of any non-availability exception determination.\n\nStrategy 2 — Use GSA Schedules with Caution: Not all items on GSA schedules are Berry Amendment compliant. Verify compliance status of each specific item, not just the schedule holder.\n\nStrategy 3 — Consider Hybrid Procurement: Structure contracts so that Berry-covered items (fabrics, textiles) are sourced domestically while non-covered customization (branding, packaging, configuration) can leverage overseas OEM capabilities.\n\nStrategy 4 — Work Through Compliant US Prime Contractors: Overseas manufacturers like MHA Industry can serve as compliant subcontractors when a US prime contractor holds the contract and properly documents the overseas sourcing with applicable exceptions.\n\nStrategy 5 — Leverage Special Procurement Authorities: Certain DHS, DEA, FBI, and other federal law enforcement agency procurements have different Berry Amendment exposure than DoD — consult your legal counsel on applicable authorities.`
    },
    {
      id: 'mha-approach',
      title: 'How MHA Industry Supports Compliant US Procurement',
      content: `MHA Industry has been manufacturing tactical gear for global defense, law enforcement, and emergency response organizations since 1990. While we are headquartered in Sialkot, Pakistan — the world's leading tactical gear manufacturing hub — we understand the documentation and compliance requirements of the US procurement marketplace.\n\nHere is how we work with US distribution partners to support compliant procurement:\n\nComplete Material Traceability: Every product we manufacture comes with full fabric mill certifications, hardware origin documentation, and material specification sheets — exactly what contracting officers need for exception determinations.\n\nMIL-SPEC Capable Production: Our manufacturing processes meet or exceed common military specifications including MIL-A-55301 (webbing), MIL-SPEC Cordura fabric requirements, and MOLLE system integration standards.\n\nOEM Partnership Model: We work exclusively with US-based distribution partners, allowing the procurement to flow through a US prime contractor who holds the Berry Amendment certification responsibility. We provide all supporting documentation.\n\nCustom Configuration Capability: The US government often needs specialized configurations that do not exist in standard domestic supply chains — custom color combinations, specific MOLLE layouts, agency-specific branding, non-standard pocket configurations. Our OEM capability fills this gap.\n\nFast Prototyping: We offer first article production within 10-15 days, enabling contracting officers to evaluate samples for source approval before committing to full production quantities.`
    },
    {
      id: 'key-questions',
      title: 'Key Questions Every Government Buyer Should Ask',
      content: `Before engaging with any tactical gear supplier — domestic or overseas — US government buyers should ask these critical compliance questions:\n\n• Is this item covered by the Berry Amendment? (Check DFARS 252.225-7012 covered item list)\n• Does the supplier have documentation of domestic content origin for all major components?\n• Has a non-availability determination been properly authorized by the contracting officer?\n• Is the contract value above or below the simplified acquisition threshold?\n• Has legal counsel reviewed the Berry Amendment compliance analysis?\n• Does the solicitation include the appropriate DFARS Berry Amendment clauses?\n• Are there any applicable trade agreements (TAA) that interact with Berry Amendment analysis?\n• Has the contracting officer documented the market research supporting any non-availability finding?\n\nThese questions are not just good practice — they are the foundation of a defensible audit trail if your agency's procurement is ever reviewed by the Government Accountability Office (GAO) or Inspector General (IG).`
    },
    {
      id: 'conclusion',
      title: 'Conclusion: Compliance Is a Partnership',
      content: `Berry Amendment compliance is complex — but it is navigable. The key is building a procurement structure that properly documents compliance, accurately invokes applicable exceptions, and maintains a clear audit trail from requirement definition through contract award and delivery.\n\nFor US government buyers who need specialized tactical gear capabilities that extend beyond what is currently available in the domestic supply chain, overseas OEM manufacturers can play a legitimate, compliant role — when the procurement is structured correctly and the documentation is complete.\n\nMHA Industry stands ready to support US distribution partners with the full documentation, material traceability, and manufacturing quality needed to build compliant procurement packages. We believe that world-class tactical gear manufacturing and proper regulatory compliance are not in conflict — they go hand in hand.\n\nContact our team to discuss how we can support your agency's tactical gear requirements within a fully documented compliance framework.`
    }
  ];

  return (
    <div className="bg-forge-black min-h-screen pt-20">
      {/* Hero */}
      <section className="relative overflow-hidden py-24 border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="/hero-1.webp" className="w-full h-full object-cover opacity-10 grayscale" alt="Background" />
          <div className="absolute inset-0 bg-gradient-to-b from-forge-black via-transparent to-forge-black" />
        </div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <SlideIn from="bottom">
            <Link to="/blog" className="inline-flex items-center gap-2 font-mono text-[10px] text-amber-fire/60 uppercase tracking-widest hover:text-amber-fire transition-colors mb-8 group">
              <ChevronRight size={12} className="rotate-180 group-hover:-translate-x-1 transition-transform" /> Back to All Articles
            </Link>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="font-mono text-[9px] px-3 py-1.5 bg-amber-fire text-forge-black uppercase tracking-widest font-black">US COMPLIANCE</span>
              <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest">JUL 2025</span>
              <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">12 MIN READ</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display uppercase tracking-tighter mb-8 leading-tight">
              Berry Amendment <span className="text-amber-fire">Compliance:</span> What US Government Buyers Need to Know About Overseas Tactical Gear Suppliers
            </h1>
            <p className="font-sans text-steel-gray text-lg leading-relaxed max-w-3xl">
              A comprehensive guide for DoD contracting officers, federal buyers, and prime contractors on navigating Berry Amendment requirements when sourcing specialized tactical gear from overseas manufacturers.
            </p>
          </SlideIn>
        </div>
      </section>

      {/* Table of Contents */}
      <section className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">

          {/* Sidebar ToC */}
          <SlideIn from="left">
            <aside className="lg:w-72 flex-shrink-0">
              <div className="sticky top-28 border border-white/5 bg-steel-dark/20 p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-6 bg-amber-fire" />
                  <span className="font-mono text-[10px] text-amber-fire uppercase tracking-[0.3em]">Table of Contents</span>
                </div>
                <nav className="space-y-3">
                  {sections.map((s, i) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="flex items-start gap-3 font-mono text-[10px] text-white/40 hover:text-amber-fire transition-colors group uppercase tracking-wider leading-relaxed"
                    >
                      <span className="text-amber-fire/30 group-hover:text-amber-fire transition-colors flex-shrink-0 mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                      <span>{s.title}</span>
                    </a>
                  ))}
                </nav>
                <div className="mt-8 pt-6 border-t border-white/5">
                  <Link to="/contact" className="btn-industrial w-full py-3 text-xs">
                    <span>Contact MHA Industry</span>
                  </Link>
                </div>
              </div>
            </aside>
          </SlideIn>

          {/* Article Body */}
          <div className="flex-1 min-w-0">
            {sections.map((s, i) => (
              <SlideIn key={s.id} from="bottom" delay={i * 0.04}>
                <article id={s.id} className="mb-16 pb-16 border-b border-white/5 last:border-0">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="font-mono text-[10px] text-amber-fire/40 tracking-[0.3em]">0{i + 1}</span>
                    <div className="h-[1px] w-8 bg-amber-fire/20" />
                    <h2 className="text-2xl md:text-3xl font-display uppercase tracking-tight text-white-pure">{s.title}</h2>
                  </div>
                  <div className="prose prose-invert max-w-none">
                    {s.content.split('\n\n').map((para, pi) => (
                      <p key={pi} className={`font-sans leading-relaxed mb-4 ${
                        para.startsWith('•') || para.startsWith('Strategy') || para.startsWith('DFARS') || para.startsWith('1.') || para.startsWith('2.') || para.startsWith('3.')
                          ? 'text-steel-gray/80 text-sm pl-4 border-l border-amber-fire/20'
                          : 'text-steel-gray text-base'
                      }`}>
                        {para}
                      </p>
                    ))}
                  </div>
                </article>
              </SlideIn>
            ))}

            {/* CTA Block */}
            <SlideIn from="bottom">
              <div className="mt-8 p-10 md:p-16 border border-amber-fire/20 bg-amber-fire/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-fire/40" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-fire/40" />
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Shield size={120} />
                </div>
                <span className="font-mono text-[10px] tracking-[0.4em] text-amber-fire uppercase block mb-4">Ready to Talk Compliance?</span>
                <h3 className="text-3xl md:text-4xl font-display uppercase tracking-tight text-white-pure mb-6">
                  Work With a Manufacturer That <span className="text-amber-fire">Understands US Procurement.</span>
                </h3>
                <p className="font-sans text-steel-gray text-base leading-relaxed max-w-2xl mb-10">
                  MHA Industry provides complete material traceability documentation, first-article samples, and OEM partnership structures designed to support Berry Amendment exception packages for US government prime contractors.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact" className="btn-industrial px-8 py-4 group">
                    <span className="flex items-center gap-3">Contact Our Team <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" /></span>
                  </Link>
                  <Link to="/quote" className="btn-outline px-8 py-4">
                    Request OEM Quote
                  </Link>
                </div>
              </div>
            </SlideIn>

            {/* Author / Meta */}
            <SlideIn from="bottom">
              <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest block mb-1">Published By</span>
                  <span className="font-mono text-xs text-white/60 uppercase tracking-widest">MHA Industry Editorial Team</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Berry Amendment', 'DoD Procurement', 'Tactical Gear', 'OEM Manufacturing', 'US Government'].map(tag => (
                    <span key={tag} className="font-mono text-[8px] px-3 py-1.5 border border-white/10 text-white/30 uppercase tracking-widest">{tag}</span>
                  ))}
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>
    </div>
  );
};

