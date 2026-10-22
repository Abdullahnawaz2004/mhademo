import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Layers, Shield, Box, HeartPulse, Crosshair, Factory, Globe } from 'lucide-react';
import { SlideIn } from './index';

export interface RelatedItem {
  title: string;
  path: string;
  desc: string;
  badge: string;
}

export const ALL_RELATED_PAGES: Record<string, RelatedItem> = {
  '/tactical-vest-manufacturer': {
    title: 'Tactical Vest Manufacturer',
    path: '/tactical-vest-manufacturer',
    badge: 'BODY ARMOR',
    desc: 'Direct OEM factory production of modular MOLLE vests and assault load carriers.'
  },
  '/plate-carrier-manufacturer': {
    title: 'Plate Carrier Manufacturer',
    path: '/plate-carrier-manufacturer',
    badge: 'BODY ARMOR',
    desc: 'Laser-cut rapid-release armor carriers engineered for SAPI and ESAPI plates.'
  },
  '/military-tactical-vest': {
    title: 'Military Tactical Vests',
    path: '/military-tactical-vest',
    badge: 'BODY ARMOR',
    desc: 'Mil-Spec combat assault vests engineered for defense forces and dynamic entry.'
  },
  '/low-profile-plate-carrier': {
    title: 'Low Profile Plate Carriers',
    path: '/low-profile-plate-carrier',
    badge: 'CONCEALABLE',
    desc: 'Ultra-thin concealable plate bags for VIP protection and undercover operations.'
  },
  '/tactical-plates-guide': {
    title: 'Tactical Plates Guide',
    path: '/tactical-plates-guide',
    badge: 'ARMOR GUIDE',
    desc: 'Technical guide on Level III, IV ceramic, steel, and UHMWPE ballistic armor plates.'
  },
  '/tactical-backpack': {
    title: 'Tactical Backpacks',
    path: '/tactical-backpack',
    badge: 'MISSION PACKS',
    desc: 'Heavy-duty 500D/1000D Cordura patrol backpacks with hydration and comms routing.'
  },
  '/tactical-bag': {
    title: 'Tactical Bags',
    path: '/tactical-bag',
    badge: 'LOAD CARRIAGE',
    desc: 'Modular gear bags, deployment kit bags, and field load-carriage systems.'
  },
  '/tactical-duffle-bag': {
    title: 'Tactical Duffle Bags',
    path: '/tactical-duffle-bag',
    badge: 'LOAD CARRIAGE',
    desc: 'High-capacity deployment duffels with stowable backpack straps and rugged base.'
  },
  '/military-backpacks-assault-packs': {
    title: 'Military Assault Packs',
    path: '/military-backpacks-assault-packs',
    badge: 'COMBAT PACKS',
    desc: '3-day assault packs with integrated laser-cut MOLLE and reinforced carry handles.'
  },
  '/tactical-range-bag': {
    title: 'Tactical Range Bags',
    path: '/tactical-range-bag',
    badge: 'RANGE GEAR',
    desc: 'Padded multi-compartment shooting range bags for pistols, ammo, and range tools.'
  },
  '/tactical-pouch-manufacturer': {
    title: 'Tactical Pouches',
    path: '/tactical-pouch-manufacturer',
    badge: 'MODULAR MOLLE',
    desc: 'OEM production of magazine, radio, grenade, and multi-utility MOLLE pouches.'
  },
  '/tactical-medical-bags': {
    title: 'Tactical Medical Bags',
    path: '/tactical-medical-bags',
    badge: 'FIELD MEDICAL',
    desc: 'First responder and combat medic backpacks with organized triage dividers.'
  },
  '/ifak-medical-pouches': {
    title: 'IFAK Medical Pouches',
    path: '/ifak-medical-pouches',
    badge: 'TRAUMA CARE',
    desc: 'Rapid tear-away Individual First Aid Kit pouches for tourniquets and trauma supplies.'
  },
  '/ems-paramedic-gear': {
    title: 'EMS & Paramedic Gear',
    path: '/ems-paramedic-gear',
    badge: 'EMERGENCY CARE',
    desc: 'High-visibility paramedic response vests, trauma kit carriers, and field medical gear.'
  },
  '/police-gloves-manufacturer': {
    title: 'Police Gloves Manufacturer',
    path: '/police-gloves-manufacturer',
    badge: 'HANDWEAR',
    desc: 'Patrol duty, search, cut-resistant, and custom department logo handwear.'
  },
  '/tactical-gloves-manufacturer': {
    title: 'Tactical Gloves Manufacturer',
    path: '/tactical-gloves-manufacturer',
    badge: 'HANDWEAR',
    desc: 'Hard knuckle tactical gloves, shooting dexterity handwear, and OEM bulk supply.'
  },
  '/military-gloves-manufacturer': {
    title: 'Military Gloves Manufacturer',
    path: '/military-gloves-manufacturer',
    badge: 'DEFENSE HANDWEAR',
    desc: 'Flame-resistant Nomex flight gloves, combat assault handwear, and arctic mittens.'
  },
  '/pilot-gloves-manufacturer': {
    title: 'Pilot & Flight Gloves Manufacturer',
    path: '/pilot-gloves-manufacturer',
    badge: 'AVIATION HANDWEAR',
    desc: 'Mil-Spec Nomex flight gloves, leather aviator handwear, and cockpit tactile gloves.'
  },
  '/dress-gloves-manufacturer': {
    title: 'Dress & Ceremonial Gloves',
    path: '/dress-gloves-manufacturer',
    badge: 'PARADE & CEREMONIAL',
    desc: 'White parade gloves, ceremonial uniform handwear, cavalry riding, and capular gloves.'
  },
  '/military-gear-manufacturer': {
    title: 'Military Gear Manufacturer',
    path: '/military-gear-manufacturer',
    badge: 'DEFENSE FACTORY',
    desc: 'Full-spectrum military equipment, combat loadout gear, and defense contracting.'
  },
  '/military-apparel': {
    title: 'Military Apparel & Uniforms',
    path: '/military-apparel',
    badge: 'COMBAT UNIFORMS',
    desc: 'Class A, BDU, and combat shirt & pant sets in certified camouflage patterns.'
  },
  '/police-gear-manufacturer': {
    title: 'Police Gear Manufacturer',
    path: '/police-gear-manufacturer',
    badge: 'LAW ENFORCEMENT',
    desc: 'Police duty vests, patrol equipment, SWAT carriers, and uniform systems.'
  },
  '/law-enforcement-gear-manufacturer': {
    title: 'Law Enforcement Gear',
    path: '/law-enforcement-gear-manufacturer',
    badge: 'AGENCY PROCUREMENT',
    desc: 'Factory-direct supplier for police departments, sheriff offices, and federal agencies.'
  },
  '/security-tactical-equipment-manufacturer': {
    title: 'Security & SWAT Equipment',
    path: '/security-tactical-equipment-manufacturer',
    badge: 'TACTICAL FORCES',
    desc: 'Riot control suits, tactical shields, SWAT helmets, and tactical entry gear.'
  },
  '/tactical-gear-manufacturer': {
    title: 'Tactical Gear Manufacturer',
    path: '/tactical-gear-manufacturer',
    badge: 'DIRECT FACTORY',
    desc: 'Factory-direct contract manufacturing of tactical equipment in Sialkot, Pakistan.'
  },
  '/tactical-gear-wholesale': {
    title: 'Tactical Gear Wholesale',
    path: '/tactical-gear-wholesale',
    badge: 'WHOLESALE B2B',
    desc: 'Direct wholesale pricing, 50-piece low MOQs, and volume container exports.'
  },
  '/tactical-gear-exporter': {
    title: 'Tactical Gear Exporter',
    path: '/tactical-gear-exporter',
    badge: 'GLOBAL LOGISTICS',
    desc: 'Worldwide air and ocean freight shipping for defense brands and distributors.'
  },
  '/bulk-tactical-gear-orders': {
    title: 'Bulk Tactical Gear Orders',
    path: '/bulk-tactical-gear-orders',
    badge: 'BULK ORDERS',
    desc: 'Streamlined tiered discounts and dedicated project management for bulk orders.'
  },
  '/tactical-gear-manufacturer-usa': {
    title: 'Tactical Gear Manufacturer USA',
    path: '/tactical-gear-manufacturer-usa',
    badge: 'USA B2B',
    desc: 'Dedicated export production and US-compatible compliance for American tactical brands.'
  }
};

const CLUSTER_MAP: Record<string, string[]> = {
  armor: [
    '/plate-carrier-manufacturer',
    '/tactical-vest-manufacturer',
    '/military-tactical-vest',
    '/low-profile-plate-carrier',
    '/tactical-plates-guide',
    '/tactical-pouch-manufacturer',
    '/tactical-gloves-manufacturer'
  ],
  bags: [
    '/tactical-backpack',
    '/tactical-bag',
    '/tactical-duffle-bag',
    '/military-backpacks-assault-packs',
    '/tactical-range-bag',
    '/tactical-medical-bags',
    '/tactical-pouch-manufacturer',
    '/tactical-gloves-manufacturer'
  ],
  medical: [
    '/tactical-medical-bags',
    '/ifak-medical-pouches',
    '/ems-paramedic-gear',
    '/tactical-backpack',
    '/tactical-pouch-manufacturer',
    '/security-tactical-equipment-manufacturer'
  ],
  gloves: [
    '/police-gloves-manufacturer',
    '/tactical-gloves-manufacturer',
    '/military-gloves-manufacturer',
    '/pilot-gloves-manufacturer',
    '/dress-gloves-manufacturer',
    '/police-gear-manufacturer',
    '/military-gear-manufacturer',
    '/tactical-vest-manufacturer',
    '/law-enforcement-gear-manufacturer',
    '/tactical-gear-wholesale'
  ],
  defense: [
    '/military-gear-manufacturer',
    '/military-tactical-vest',
    '/military-backpacks-assault-packs',
    '/military-gloves-manufacturer',
    '/pilot-gloves-manufacturer',
    '/military-apparel',
    '/tactical-gear-manufacturer-usa'
  ],
  police: [
    '/police-gear-manufacturer',
    '/law-enforcement-gear-manufacturer',
    '/police-gloves-manufacturer',
    '/dress-gloves-manufacturer',
    '/security-tactical-equipment-manufacturer',
    '/plate-carrier-manufacturer',
    '/ifak-medical-pouches'
  ],
  wholesale: [
    '/tactical-gear-wholesale',
    '/tactical-gloves-manufacturer',
    '/tactical-gear-exporter',
    '/bulk-tactical-gear-orders',
    '/tactical-gear-manufacturer',
    '/tactical-gear-manufacturer-usa',
    '/tactical-vest-manufacturer'
  ]
};

interface RelatedGearHubProps {
  currentPath: string;
  category?: 'armor' | 'bags' | 'medical' | 'gloves' | 'defense' | 'police' | 'wholesale';
  title?: string;
  subtitle?: string;
  customLinks?: RelatedItem[];
}

export const RelatedGearHub: React.FC<RelatedGearHubProps> = ({
  currentPath,
  category = 'armor',
  title = 'RELATED TACTICAL GEAR & DEFENSE HUBS',
  subtitle = 'Explore technical manufacturing specifications, custom OEM options, and volume wholesale supply across our tactical product lines.',
  customLinks
}) => {
  let itemsToDisplay: RelatedItem[] = [];

  if (customLinks && customLinks.length > 0) {
    itemsToDisplay = customLinks.filter(item => item.path !== currentPath);
  } else {
    const cluster = CLUSTER_MAP[category] || CLUSTER_MAP.armor;
    const filteredKeys = cluster.filter(p => p !== currentPath);

    // If less than 4, borrow from general wholesale
    let combinedKeys = [...filteredKeys];
    if (combinedKeys.length < 4) {
      const fallbackKeys = CLUSTER_MAP.wholesale.filter(p => p !== currentPath && !combinedKeys.includes(p));
      combinedKeys = [...combinedKeys, ...fallbackKeys];
    }

    itemsToDisplay = combinedKeys
      .slice(0, 6)
      .map(k => ALL_RELATED_PAGES[k])
      .filter(Boolean);
  }

  if (itemsToDisplay.length === 0) return null;

  return (
    <section className="py-24 border-b border-white/5 bg-forge-black/90">
      <div className="max-w-7xl mx-auto px-6">
        <SlideIn from="bottom">
          <div className="text-center mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-amber-fire mb-3 block font-bold">
              CROSS-CATEGORY DIRECTORY
            </span>
            <h2 className="text-3xl md:text-5xl font-display uppercase tracking-tight text-white-pure mb-4">
              {title}
            </h2>
            <p className="font-sans text-steel-gray text-base max-w-2xl mx-auto font-light leading-relaxed">
              {subtitle}
            </p>
          </div>
        </SlideIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {itemsToDisplay.map((item, idx) => (
            <SlideIn key={item.path} from="bottom" delay={idx * 0.05}>
              <Link
                to={item.path}
                className="group flex flex-col justify-between p-6 border border-white/10 bg-steel-dark/15 hover:bg-steel-dark/30 hover:border-amber-fire/40 transition-all duration-300 h-full relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[10px] text-amber-fire tracking-widest px-2.5 py-1 border border-amber-fire/20 bg-amber-fire/5 uppercase">
                      {item.badge}
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-white/40 group-hover:text-amber-fire group-hover:translate-x-1.5 transition-all"
                    />
                  </div>
                  <h3 className="font-display text-xl text-white-pure uppercase tracking-tight mb-2 group-hover:text-amber-fire transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-steel-gray text-xs leading-relaxed font-light mb-6">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[11px] text-white/50 group-hover:text-white transition-colors">
                  <span className="uppercase tracking-wider">Specifications &amp; Supply</span>
                  <ChevronRight size={14} className="text-amber-fire" />
                </div>
              </Link>
            </SlideIn>
          ))}
        </div>
      </div>
    </section>
  );
};
