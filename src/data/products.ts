export interface ProductSpecification {
  material: string;
  weight?: string;
  dimensions?: string;
  hardware?: string;
  stitching?: string;
  ballisticCompatibility?: string;
  closureSystem?: string;
  webbing?: string;
  lining?: string;
  weightCapacity?: string;
  impactResistance?: string;
  weave?: string;
  finish?: string;
  careInstructions?: string;
  maintenance?: string;
  meshSize?: string;
  [key: string]: string | undefined;
}

export interface Product {
  id: string;
  name: string;
  category: 'PLATE CARRIERS' | 'TACTICAL VESTS' | 'COMBAT CARRIERS' | 'BAGS & POUCHES' | 'ACCESSORIES & EQUIPMENT' | 'SECURITY & RESCUE';
  tag: string;
  shortDesc: string;
  fullDesc: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  img: string;
  gallery: string[];
  altText: string;
  material: string;
  moq: string;
  leadTime: string;
  features: string[];
  specifications: ProductSpecification;
  applications: string[];
  customizationOptions: string[];
  oemDetails: string;
  seoTitle: string;
  metaDescription: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "mha-phantom-plate-carrier",
    name: "MHA Phantom Plate Carrier",
    category: "PLATE CARRIERS",
    tag: "OEM FLAGSHIP",
    shortDesc: "Advanced low-profile armor carrier engineered by direct tactical vest manufacturer MHA Industry with heavy-duty laser-cut MOLLE webbing and rapid-release buckles.",
    fullDesc: "The MHA Phantom Plate Carrier represents MHA Industry's flagship engineering in modern tactical armor carriage. Designed specifically for military contractors, tactical distributors, and defense procurement programs, this low-profile carrier delivers high-durability load-bearing capability while preserving full operator mobility. The front and rear plate bags accommodate standard SAPI and ESAPI ballistic plates, while 3D mesh interior channels maximize airflow during extended tactical operations. Built to strict MIL-SPEC tolerances using genuine 1000D Cordura nylon with bonded nylon stitching.",
    primaryKeyword: "tactical plate carrier manufacturer",
    secondaryKeywords: [
      "OEM plate carrier supplier",
      "military plate carrier manufacturer",
      "custom plate carrier wholesale",
      "low profile armor carrier supplier",
      "tactical body armor vest factory"
    ],
    img: "/n15.webp",
    gallery: ["/n15.webp", "/n15.webp"],
    altText: "MHA Phantom Plate Carrier tactical armor carrier manufactured by MHA Industry",
    material: "1000D CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "MIL-SPEC 1000D Cordura exterior with polyurethane water-repellent finish",
      "Laser-cut and reinforced heavy-duty MOLLE webbing matrix",
      "Quick-release emergency egress buckle system at shoulders and cummerbund",
      "Breathable antimicrobial 3D padded mesh interior lining for heat dissipation",
      "Integrated emergency drag handle rated to 150kg tensile strength",
      "Hook-and-loop front and back ID panels for departmental insignia"
    ],
    specifications: {
      material: "1000D Genuine Cordura Nylon",
      weight: "1.15 kg (unloaded)",
      ballisticCompatibility: "10x12 inch Standalone Level III / IV & ESAPI Plates",
      hardware: "Military-grade UTX Duraflex quick-release buckles",
      stitching: "Mil-Spec VT-295 bonded nylon thread, bar-tacked at stress points",
      closureSystem: "Adjustable elastic cummerbund with side plate pocket options"
    },
    applications: [
      "Military infantry and special tactical reconnaissance",
      "Federal and metropolitan SWAT team operations",
      "Private security and high-threat executive protection",
      "Tactical law enforcement active shooter response"
    ],
    customizationOptions: [
      "Custom camouflage patterns: MultiCam, Ranger Green, Coyote Brown, Black, Wolf Grey",
      "Private label woven tags, rubber patch molding, and heat-transfer branding",
      "Laser-cut vs. traditional sewn webbing configurations",
      "Custom side cummerbund pouch configurations for radios and side armor"
    ],
    oemDetails: "Full OEM/ODM manufacturing with rapid prototyping in 5-7 business days. Custom contract packaging, barcoding, and export compliance documentation included.",
    seoTitle: "Tactical Plate Carrier Manufacturer | MHA Phantom Carrier | MHA Industry",
    metaDescription: "Factory direct tactical plate carrier manufacturer. MHA Phantom Plate Carrier features 1000D Cordura, quick-release egress, and custom OEM branding. Inquire for bulk B2B orders."
  },
  {
    id: "mha-phantom-elite-plate-carrier",
    name: "MHA PHANTOM™ Elite Plate Carrier",
    category: "PLATE CARRIERS",
    tag: "ELITE SERIES",
    shortDesc: "Precision-engineered ballistic plate carrier manufactured with kinetic polymer laminates and 1000D Cordura for defense procurement and elite tactical units.",
    fullDesc: "The MHA PHANTOM™ Elite Plate Carrier is developed for elite armed units and federal tactical operators who demand minimal bulk with maximum structural stability. Constructed with high-tenacity kinetic polymer laminate combined with genuine 1000D Cordura, this carrier ensures extreme resistance against tearing, chemical abrasion, and water absorption. Featuring a reinforced cummerbund designed to accept both soft armor panels and hard side ballistic plates without sagging.",
    primaryKeyword: "ballistic plate carrier manufacturer",
    secondaryKeywords: [
      "elite tactical carrier supplier",
      "custom military plate carrier factory",
      "OEM ballistic carrier",
      "law enforcement plate carrier manufacturer",
      "defense contractor armor carrier"
    ],
    img: "/pp-12-.webp",
    gallery: ["/pp-12-.webp", "/pp-12.webp", "/pp-12.jpeg"],
    altText: "MHA Phantom Elite Plate Carrier military ballistic armor vest by MHA Industry",
    material: "KINETIC POLYMER / 1000D CORDURA",
    moq: "50 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "Kinetic polymer laser-cut MOLLE laminate for maximum weight reduction",
      "Adjustable load-bearing skeletal cummerbund with side armor pockets",
      "Reinforced rear drag handle rated at 150 kg for emergency extraction",
      "Water-repellent, oil-resistant, and flame-retardant surface treatment",
      "Cable and hydration tube management routing channels across shoulder straps",
      "Multi-angle quick release clip system for rapid field removal"
    ],
    specifications: {
      material: "Kinetic Polymer Laminate + 1000D Cordura",
      weight: "0.98 kg",
      ballisticCompatibility: "10x12 inch Shooter's Cut, Swimmer's Cut, and SAPI",
      hardware: "Low-profile ITW Nexus Mil-Spec hardware",
      stitching: "Reinforced box-X and multi-row lockstitch",
      webbing: "Hydrophobic composite laminate webbing"
    },
    applications: [
      "Special Operations Forces (SOF) maritime and desert operations",
      "State police tactical response units",
      "Border patrol tactical teams",
      "Tactical vehicle crews requiring low-bulk armor"
    ],
    customizationOptions: [
      "Custom fabric selection: 500D vs 1000D Cordura or Hypalon laminates",
      "Laser-etched departmental serial numbering and batch tracking",
      "OEM brand labels, hangtags, and military packaging options",
      "IRR (Infra-Red Reflective) signature reduction coating on demand"
    ],
    oemDetails: "Direct factory OEM contract production. Available for customized government tenders and commercial defense brand contracts.",
    seoTitle: "Ballistic Plate Carrier Manufacturer | MHA Phantom Elite | MHA Industry",
    metaDescription: "MHA Industry is a factory-direct ballistic plate carrier manufacturer. The Phantom Elite delivers kinetic polymer strength, 1000D Cordura, and custom OEM manufacturing."
  },
  {
    id: "mha-predator-combat-carrier-system",
    name: "MHA PREDATOR™ Combat Carrier System",
    category: "COMBAT CARRIERS",
    tag: "TACTICAL HEAVY DUTY",
    shortDesc: "Heavy-duty combat carrier system built by MHA Industry with integrated magazine management and comprehensive weight-distribution architecture.",
    fullDesc: "The MHA PREDATOR™ Combat Carrier System is an all-in-one combat load-bearing platform engineered for prolonged battlefield engagements. As an experienced military gear manufacturer, MHA Industry builds the Predator system with an integrated weight-distribution matrix that shifts heavy ammunition, communications, and ballistic plate weights away from the trapezius and onto the operator's core structure. Equipped with integral triple rifle mag inserts, radio carriage sleeves, and comprehensive modular MOLLE coverage.",
    primaryKeyword: "combat carrier system manufacturer",
    secondaryKeywords: [
      "tactical combat vest manufacturer",
      "military combat carrier OEM",
      "heavy duty plate carrier supplier",
      "tactical gear manufacturer for police",
      "military body armor platform supplier"
    ],
    img: "/pp-13-.webp",
    gallery: ["/pp-13-.webp", "/pp-13.webp"],
    altText: "MHA Predator Combat Carrier System heavy duty armor vest manufactured by MHA Industry",
    material: "1000D CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "10 DAYS",
    features: [
      "Heavy load weight-distribution matrix with ergonomic padded shoulder pads",
      "Full front and rear hook-and-loop ID panels for morale and tactical patches",
      "Integrated modular triple magazine and multi-tool pouch attachment mounts",
      "Heavy-duty cummerbund with elastic tensioning for active tactical maneuvering",
      "Drop-down groin protection and shoulder armor interface attachment loops",
      "Reinforced dual extraction handles for emergency casualty recovery"
    ],
    specifications: {
      material: "MIL-SPEC 1000D Cordura Nylon with DWR coating",
      weight: "1.45 kg",
      ballisticCompatibility: "Full front/rear 10x12 inch plates plus soft armor inserts",
      hardware: "High-impact polymer quick-release side clips",
      stitching: "Double-needle industrial stitching with bar-tack reinforcement",
      webbing: "High-tensile nylon webbing exceeding 2,000 lbs tensile rating"
    },
    applications: [
      "Frontline combat deployments and assault operations",
      "High-risk warrant service and riot suppression",
      "Perimeter defense and checkpoint security operations",
      "Armored vehicle crews and combat engineering units"
    ],
    customizationOptions: [
      "OEM colorways: Coyote Brown, OD Green, Digital Camo, Black, Multi-Terrain",
      "Custom magazine pouch dimensions (5.56, 7.62, or submachine gun magazines)",
      "Detachable side cummerbund armor carrier pockets",
      "Private label branding with woven labels and custom packaging"
    ],
    oemDetails: "B2B wholesale manufacturing with flexible minimum order quantities. Custom prototype sample available within 7 business days.",
    seoTitle: "Combat Carrier System Manufacturer | MHA Predator System | MHA Industry",
    metaDescription: "Factory direct combat carrier system manufacturer. The MHA Predator offers 1000D Cordura construction, integrated magazine mounts, and heavy load balance for OEM buyers."
  },
  {
    id: "mha-sentinel-modular-plate-carrier",
    name: "MHA SENTINEL™ Modular Plate Carrier",
    category: "PLATE CARRIERS",
    tag: "SYSTEM SPEC",
    shortDesc: "Modular tactical plate carrier designed for global wholesale distributors and private label tactical brands seeking TCCC-grade 500D Cordura reliability.",
    fullDesc: "The MHA SENTINEL™ Modular Plate Carrier offers unmatched adaptability across diverse mission environments. Utilizing high-performance 500D Cordura nylon to balance rugged abrasion resistance with lightweight agility, the Sentinel features a swift-detach front placard system allowing operators to switch loadouts from patrol rifle magazines to medical kit pouches in seconds. Manufactured in Pakistan at MHA's state-of-the-art facility for international defense clients.",
    primaryKeyword: "modular plate carrier manufacturer",
    secondaryKeywords: [
      "custom plate carrier supplier",
      "OEM modular tactical carrier",
      "wholesale plate carrier supplier",
      "tactical gear manufacturer USA",
      "500D Cordura armor carrier"
    ],
    img: "/pp-14-.webp",
    gallery: ["/pp-14-.webp", "/pp-14.webp"],
    altText: "MHA Sentinel Modular Plate Carrier tactical equipment by MHA Industry",
    material: "TCCC GRADE / 500D CORDURA",
    moq: "50 PCS",
    leadTime: "12 DAYS",
    features: [
      "Modular front placard system with dual QASM side-release clips and Velcro backing",
      "Engineered for standard ESAPI and shooter-cut hard armor plates",
      "Ventilated spacer mesh padding across chest and back plate surfaces",
      "Low-profile padded shoulder harness with antenna and hydration hose channels",
      "Reinforced drag handle integrated flush into the upper back panel",
      "Internal bottom-loading plate retention straps for zero vertical bounce"
    ],
    specifications: {
      material: "500D Mil-Spec Cordura Nylon",
      weight: "0.89 kg",
      ballisticCompatibility: "Medium and Large ESAPI / SAPI Plates (Up to 10.5x13.25 in)",
      hardware: "National Molding / ITW Nexus fasteners",
      stitching: "Bonded nylon thread with 8-10 stitches per inch",
      closureSystem: "Velcro hook-and-loop with elastic shock-cord adjustment"
    },
    applications: [
      "Rapid reaction tactical forces and CQB teams",
      "Urban patrol operations and tactical interdiction",
      "Private military contractor (PMC) protection services",
      "Tactical marksman and reconnaissance personnel"
    ],
    customizationOptions: [
      "Placard variations: 3-mag rifle, 4-mag subgun, or admin/utility hybrid",
      "Quick-release magnetic or tube hardware options",
      "Custom woven brand labels and barcoded retail packaging",
      "Multi-pattern camouflage or solid tactical colors"
    ],
    oemDetails: "Supplied directly from factory floor with full quality assurance sign-offs and international freight handling (FOB, CIF, DDP).",
    seoTitle: "Modular Plate Carrier Manufacturer | MHA Sentinel Carrier | MHA Industry",
    metaDescription: "MHA Industry manufactures the Sentinel Modular Plate Carrier. 500D Cordura construction, quick-detach front placard system, and custom OEM private labeling."
  },
  {
    id: "mha-fusion-woodland-digital-combat-carrier",
    name: "MHA FUSION™ Woodland Digital Combat Carrier",
    category: "COMBAT CARRIERS",
    tag: "DIGITAL WOODLAND",
    shortDesc: "Military-spec digital camouflage combat carrier vest equipped with integrated magazine retention pouches and modular attachment rails.",
    fullDesc: "The MHA FUSION™ Woodland Digital Combat Carrier provides field concealment and tactical load-carriage in dense foliage and woodland operating environments. Engineered from 1000D high-density digital camo nylon fabric, this vest incorporates triple rifle magazine retention pouches on the front panel and quick-detach side buckles. Designed by MHA Industry for military units, border enforcement agencies, and tactical forest service teams.",
    primaryKeyword: "camouflage combat vest manufacturer",
    secondaryKeywords: [
      "woodland camo plate carrier",
      "digital camo tactical vest supplier",
      "military camouflage vest OEM",
      "tactical gear manufacturer Pakistan",
      "military uniform and vest manufacturer"
    ],
    img: "/pp-17-nobg.webp",
    gallery: ["/pp-17.webp", "/pp-17.webp"],
    altText: "MHA Fusion Woodland Digital Combat Carrier manufactured by MHA Industry",
    material: "1000D DIGITAL CAMO NYLON",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "High-density 1000D digital woodland camouflage fabric with UV resistance",
      "Integrated triple rifle magazine pouches with adjustable bungee retention tabs",
      "Quick-detach side buckles for rapid uncoupling during waterborne operations",
      "Comprehensive MOLLE/PALS webbing grid across front, back, and cummerbund",
      "Padded interior body facing with moisture-wicking breathable lining",
      "Heavy-duty rescue drag handle reinforced with multiple bar-tacks"
    ],
    specifications: {
      material: "1000D Digital Camouflage Ballistic Nylon",
      weight: "1.30 kg",
      ballisticCompatibility: "10x12 inch Standalone Ceramic / Polyethylene Armor",
      hardware: "Military-spec acetal polymer buckles",
      stitching: "Multi-point bar-tacked stress zones",
      webbing: "Mil-W-43668 compliant nylon webbing"
    },
    applications: [
      "Infantry and woodland tactical warfare operations",
      "Border control and forested perimeter security",
      "Tactical tracking and search-and-rescue teams",
      "Wildland tactical law enforcement operations"
    ],
    customizationOptions: [
      "Custom camouflage patterns: Digital Woodland, Desert Digital, MARPAT style, Multicam",
      "Integration of side armor pockets or internal radio holsters",
      "Custom hook-and-loop department callsign patches",
      "OEM packaging, custom cartons, and brand tagging"
    ],
    oemDetails: "Direct factory production in Sialkot, Pakistan. Guaranteed production consistency across bulk multi-thousand unit orders.",
    seoTitle: "Camouflage Combat Vest Manufacturer | MHA Fusion Carrier | MHA Industry",
    metaDescription: "Factory direct camouflage combat vest manufacturer. The MHA Fusion Woodland Carrier offers 1000D digital camo, integrated mag pouches, and custom OEM manufacturing."
  },
  {
    id: "mha-first-responder-plate-carrier",
    name: "MHA FIRST RESPONDER Plate Carrier",
    category: "SECURITY & RESCUE",
    tag: "CIVIL & RESCUE",
    shortDesc: "High-visibility civil rescue plate carrier engineered for tactical emergency medics, fire rescue responders, and active shooter response personnel.",
    fullDesc: "The MHA FIRST RESPONDER Plate Carrier is designed specifically for rescue task forces, tactical emergency medical services (TEMS), and fire-rescue personnel who operate in high-threat unified command zones. Built with high-visibility reflective striping and vibrant identification panels, this carrier protects civilian first responders with standard 10x12 rifle plates while providing rapid-access slots for tourniquets, shears, and trauma supplies.",
    primaryKeyword: "first responder plate carrier manufacturer",
    secondaryKeywords: [
      "TEMS armor carrier supplier",
      "fire rescue tactical vest manufacturer",
      "EMS plate carrier OEM",
      "paramedic armor carrier supplier",
      "high visibility tactical carrier factory"
    ],
    img: "/pp-19-nobg.webp",
    gallery: ["/pp-19.webp", "/pp-19.webp"],
    altText: "MHA First Responder Plate Carrier emergency rescue tactical vest by MHA Industry",
    material: "1000D BALLISTIC CORDURA",
    moq: "50 PCS",
    leadTime: "14 DAYS",
    features: [
      "Certified 3M Scotchlite high-visibility reflective identification strips",
      "Dedicated rapid-access trauma shear holder and tourniquet retention loops",
      "Lightweight ergonomic plate carrier core engineered for unrestricted movement",
      "Dual side communication wire and radio microphone guide channels",
      "Heavy-duty front and back hook-and-loop patches for 'MEDIC', 'RESCUE', or 'FIRE' tags",
      "Adjustable padded cummerbund accommodating responders wearing turnout gear"
    ],
    specifications: {
      material: "1000D Ballistic Cordura with water-repellent finish",
      weight: "1.05 kg",
      ballisticCompatibility: "10x12 inch Level III / IV Standalone Hard Armor Plates",
      hardware: "High-impact non-sparking Delrin hardware",
      stitching: "High-tenacity nylon thread with cross-box stitching",
      webbing: "Mil-spec nylon webbing with reflective piping accents"
    },
    applications: [
      "Rescue Task Force (RTF) integrated active-shooter operations",
      "Tactical EMS and battlefield combat casualty care (TCCC)",
      "Municipal fire department high-risk response details",
      "Airport and maritime port emergency response personnel"
    ],
    customizationOptions: [
      "Color choices: High-Vis Red, Royal Blue, Hi-Vis Yellow, Black, Wolf Grey",
      "Custom embroidered or reflective agency department patches",
      "Pre-configured IFAK and radio pouch integration",
      "OEM branding, serial labeling, and custom procurement packaging"
    ],
    oemDetails: "Engineered specifically for municipal government tenders and international emergency responder contracts. Direct factory pricing.",
    seoTitle: "First Responder Plate Carrier Manufacturer | TEMS Vest | MHA Industry",
    metaDescription: "MHA Industry manufactures first responder plate carriers for EMS, TEMS, and fire-rescue teams. High-vis 1000D Cordura with custom department OEM branding."
  },
  {
    id: "mha-mission-ready-plate-carrier",
    name: "MHA Mission Ready Plate Carrier",
    category: "PLATE CARRIERS",
    tag: "COYOTE BROWN",
    shortDesc: "Mil-Spec Coyote Brown plate carrier manufactured with integrated elastic magazine sleeves and reinforced load-bearing cummerbund rails.",
    fullDesc: "The MHA Mission Ready Plate Carrier is designed for arid and desert operational theaters where durability, dust resistance, and rapid weapon deployment are vital. Fabricated from certified 1000D Cordura nylon in tactical Coyote Brown, this carrier features integrated elastic magazine retention compartments that hold magazines securely without rattle while allowing rapid reloading. MHA Industry manufactures this platform for defense forces and tactical wholesalers worldwide.",
    primaryKeyword: "coyote brown plate carrier manufacturer",
    secondaryKeywords: [
      "military tactical vest OEM",
      "desert plate carrier supplier",
      "wholesale tactical carrier Pakistan",
      "tactical vest OEM manufacturer",
      "mil spec plate carrier supplier"
    ],
    img: "/pp-21-nobg.webp",
    gallery: ["/pp-21.webp", "/pp-21.webp"],
    altText: "MHA Mission Ready Plate Carrier in Coyote Brown tactical gear by MHA Industry",
    material: "1000D CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "14 DAYS",
    features: [
      "Mil-Spec Coyote Brown 1000D Cordura with dust and moisture resistance",
      "Integrated elastic magazine retention compartments on front placard",
      "Adjustable waist cummerbund rail system with MOLLE attachment points",
      "Heavy-duty drag handle with reinforced double-stitched box patterns",
      "Front and rear loop panels for identification and unit insignia",
      "Quick-cinch shoulder strap system for fast operator sizing"
    ],
    specifications: {
      material: "1000D Genuine Cordura Nylon",
      weight: "1.10 kg",
      ballisticCompatibility: "10x12 inch Shooter and Swimmer cut plates",
      hardware: "Duraflex polymer hardware",
      stitching: "Bonded nylon thread, double-row lockstitch",
      webbing: "Color-matched Coyote Brown mil-spec nylon webbing"
    },
    applications: [
      "Desert and arid military operations",
      "Specialized tactical infantry units",
      "Contract security details in Middle East and North Africa regions",
      "Professional tactical shooting academies and ranges"
    ],
    customizationOptions: [
      "Colorway options: Coyote Brown, Desert Tan, Ranger Green, Multicam",
      "Laser-cut vs. traditional webbed cummerbund",
      "Custom patch panels and OEM rubber brand tags",
      "Bulk export carton packaging with customer SKUs"
    ],
    oemDetails: "Direct factory OEM contract manufacturing. Full batch inspection reports and custom branding provided for wholesale importers.",
    seoTitle: "Coyote Brown Plate Carrier Manufacturer | Mission Ready | MHA Industry",
    metaDescription: "Factory direct Coyote Brown plate carrier manufacturer. The MHA Mission Ready features 1000D Cordura, integrated mag compartments, and OEM customization."
  },
  {
    id: "mha-modular-combat-plate-carrier",
    name: "MHA Modular Combat Plate Carrier",
    category: "PLATE CARRIERS",
    tag: "BLACK EDITION",
    shortDesc: "Sleek tactical black combat plate carrier with precision laser-cut MOLLE matrix and quick-release egress hardware for law enforcement operators.",
    fullDesc: "The MHA Modular Combat Plate Carrier Black Edition is engineered for metropolitan police tactical units, SWAT operators, and tactical security professionals who demand an aggressive, low-visibility profile with full load modularity. By replacing traditional nylon webbing with continuous laser-cut negative-space MOLLE slots, this carrier reduces overall vest weight by up to 20% while providing complete attachment versatility for magazine pouches, cuff cases, and duty gear.",
    primaryKeyword: "laser cut plate carrier manufacturer",
    secondaryKeywords: [
      "SWAT plate carrier manufacturer",
      "police plate carrier supplier",
      "black tactical vest OEM",
      "law enforcement plate carrier factory",
      "custom tactical gear manufacturer"
    ],
    img: "/pp-27-nobg.webp",
    gallery: ["/pp-27.webp", "/pp-27.webp"],
    altText: "MHA Modular Combat Plate Carrier laser cut tactical black vest by MHA Industry",
    material: "1000D BALLISTIC NYLON",
    moq: "50 PCS",
    leadTime: "14 DAYS",
    features: [
      "Precision laser-cut MOLLE matrix engineered into high-strength laminate",
      "Tactical quick-release egress buckles on shoulder straps and cummerbund",
      "Slim profile high-mobility cut allowing smooth weapon shouldering",
      "Hydration carrier and tactical backpack routing channels on rear plate bag",
      "Breathable moisture-wicking spacer mesh on body-contact surfaces",
      "Heavy load-rated drag handle rated for rapid casualty extraction"
    ],
    specifications: {
      material: "1000D Ballistic Nylon Laminate",
      weight: "0.95 kg",
      ballisticCompatibility: "10x12 inch Standalone Ceramic / Steel / PE Plates",
      hardware: "Quick-release tactical slide buckles",
      stitching: "Reinforced bar-tacking along every laser-cut cell",
      closureSystem: "Skeletonized cummerbund with quick-connect latches"
    },
    applications: [
      "Metropolitan SWAT and special enforcement teams",
      "Counter-narcotics and high-risk federal operations",
      "Corrections emergency response teams (CERT)",
      "High-threat diplomatic and executive transport details"
    ],
    customizationOptions: [
      "Available in Tactical Black, Midnight Navy, Wolf Grey, OD Green",
      "Internal radio and cuff pouch integration",
      "Custom laser-engraved department insignias and patches",
      "Private label branding and custom retail barcode hangtags"
    ],
    oemDetails: "Custom OEM production with low MOQs and rapid international air or sea freight direct from our manufacturing plant.",
    seoTitle: "Laser Cut Plate Carrier Manufacturer | SWAT Black Edition | MHA Industry",
    metaDescription: "Direct factory laser cut plate carrier manufacturer. The MHA Modular Combat Black Edition provides lightweight tactical laminate, quick release, and OEM branding."
  },
  {
    id: "mha-defender-x-tactical-vest",
    name: "MHA Defender-X Tactical Vest",
    category: "TACTICAL VESTS",
    tag: "HEAVY DUTY",
    shortDesc: "High-durability modular tactical vest designed to distribute heavy combat loads, ammunition pouches, and hard armor ballistic plates.",
    fullDesc: "The MHA Defender-X Tactical Vest is engineered for extended duty operations where operators must carry extensive ammunition, communication gear, and hydration systems without sacrificing physical stamina. Featuring an integrated full-body load distribution frame, the Defender-X effectively balances equipment weight across the shoulder harness and waist belt. Manufactured with genuine 1000D Cordura nylon and reinforced with military-spec bar-tacking at all primary stress points.",
    primaryKeyword: "tactical vest manufacturer",
    secondaryKeywords: [
      "OEM tactical vest supplier",
      "military tactical vest factory",
      "combat vest manufacturer",
      "heavy duty duty vest wholesale",
      "tactical gear manufacturer Pakistan"
    ],
    img: "/pp-10-nobg.webp",
    gallery: ["/pp-10.webp", "/pp-10.jpeg"],
    altText: "MHA Defender-X Tactical Vest heavy duty combat armor vest manufactured by MHA Industry",
    material: "1000D CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "Full body load distribution frame with ergonomically contoured shoulder belts",
      "Front, side, and rear MOLLE webbing channels for maximum pouch expansion",
      "Heavy-duty tactical front zipper closure reinforced with dual quick-release clips",
      "Internal dual plate pockets accepting standard hard ballistic plates",
      "Integrated emergency drag handle with 150 kg pull certification",
      "Breathable antimicrobial interior mesh lining for active temperature regulation"
    ],
    specifications: {
      material: "1000D Mil-Spec Cordura Nylon",
      weight: "1.35 kg",
      ballisticCompatibility: "10x12 inch Standalone Plates + Soft Ballistic Inserts",
      hardware: "YKK heavy-duty zippers and Duraflex hardware",
      stitching: "Bonded nylon thread, box-X stitched strap anchor points",
      closureSystem: "Front zipper plus dual buckle retention strap system"
    },
    applications: [
      "Military peacekeeping and perimeter combat security",
      "Law enforcement tactical response and riot control squads",
      "Armed transport and convoy escort security",
      "Maritime interdiction and port security details"
    ],
    customizationOptions: [
      "Fabric options: 500D vs 1000D Cordura, Ripstop Nylon, or Polyester",
      "Custom pouch kits (mag pouches, utility pouches, radio sleeves)",
      "Department badge loop areas and agency reflective heat transfers",
      "Complete OEM private-label production with custom hangtags"
    ],
    oemDetails: "Direct factory OEM supply. Custom contract quotes available for defense distributors and tender procurement agencies worldwide.",
    seoTitle: "Tactical Vest Manufacturer | MHA Defender-X Tactical Vest | MHA Industry",
    metaDescription: "Factory direct tactical vest manufacturer. The MHA Defender-X delivers 1000D Cordura durability, load-distribution ergonomics, and OEM customization."
  },
  {
    id: "mha-tactical-duty-vest",
    name: "MHA Tactical Duty Vest",
    category: "TACTICAL VESTS",
    tag: "DUTY MESH",
    shortDesc: "High-strength breathable ballistic mesh combat vest equipped with integrated utility pockets, ammunition slots, and universal holster mount.",
    fullDesc: "The MHA Tactical Duty Vest is engineered for warm-climate deployments, security patrols, and fast-paced tactical training scenarios where breathability is essential. Built upon a high-tenacity reinforced ballistic mesh core, this vest promotes constant convective airflow while supporting multiple utility pockets, shotgun shell sleeves, rifle magazine pouches, and a cross-draw pistol holster. Manufactured by MHA Industry with precision stitching for police departments and tactical security agencies.",
    primaryKeyword: "tactical duty vest manufacturer",
    secondaryKeywords: [
      "police duty vest supplier",
      "mesh tactical vest manufacturer",
      "cross draw tactical vest OEM",
      "law enforcement vest supplier",
      "wholesale tactical duty vest"
    ],
    img: "/pp-32-removebg-preview.webp",
    gallery: ["/pp-32-removebg-preview.webp", "/pp-32.webp"],
    altText: "MHA Tactical Duty Vest breathable mesh combat vest manufactured by MHA Industry",
    material: "REINFORCED BALLISTIC MESH",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "Breathable high-tenacity polyester mesh base for superior thermal control",
      "Multi-pocket configuration: triple rifle mag slots, dual utility pockets, compass pouch",
      "Detachable universal cross-draw pistol holster compatible with duty handguns",
      "Adjustable side strap tensioners allowing a custom tailored fit over clothing",
      "Heavy-duty tactical web belt included with dual detachable mag pouches",
      "Padded non-slip shooting shoulder panel for weapon stock stabilization"
    ],
    specifications: {
      material: "Heavy-Duty Ballistic Polyester Mesh + 600D Poly Accents",
      weight: "1.20 kg",
      hardware: "Heavy-duty front resin zipper with quick-snap buckle tabs",
      stitching: "Reinforced stress-point bar-tacking",
      closureSystem: "Full-length center zipper with adjustable side lacing/straps",
      webbing: "High-strength nylon webbing on rear panel for modular attachments"
    },
    applications: [
      "Private security patrols and guard services",
      "Police tactical response training and range qualifications",
      "Search-and-rescue teams operating in high-heat climates",
      "Corrections officers and tactical transport units"
    ],
    customizationOptions: [
      "Available in Tactical Black, Coyote Tan, Olive Drab, Navy Blue",
      "Fixed vs. modular pouch layouts on the front panel",
      "Custom agency Velcro badge panels front and rear",
      "Private label branding, barcode stickers, and export packaging"
    ],
    oemDetails: "Direct-from-factory volume manufacturing. Flexible sizing from Small to 3XL with custom spec sheets provided for bulk tender contracts.",
    seoTitle: "Tactical Duty Vest Manufacturer | MHA Mesh Combat Vest | MHA Industry",
    metaDescription: "Factory direct tactical duty vest manufacturer. Breathable ballistic mesh, integrated utility and mag pouches, and custom OEM manufacturing for police and security."
  },
  {
    id: "mha-security-operations-vest",
    name: "MHA Security Operations Vest",
    category: "SECURITY & RESCUE",
    tag: "LAW ENFORCEMENT",
    shortDesc: "Heavy-duty police and security utility vest featuring ID patch panels, radio holster, tactical belt loops, and high-tenacity reinforced stitching.",
    fullDesc: "The MHA Security Operations Vest is engineered for municipal police officers, corporate security professionals, and private surveillance teams requiring organized access to critical operational tools. Featuring dedicated radio sleeves, flashlight holders, handcuff pouches, and oversized ID patch zones, this vest provides an authoritative tactical appearance while distributing gear weight away from the duty belt.",
    primaryKeyword: "police security vest manufacturer",
    secondaryKeywords: [
      "law enforcement utility vest supplier",
      "security guard vest OEM",
      "tactical patrol vest manufacturer",
      "custom security gear supplier",
      "wholesale police duty vest factory"
    ],
    img: "/pp-7-removebg-preview.webp",
    gallery: ["/pp-7-removebg-preview.webp", "/pp-7.jpeg"],
    altText: "MHA Security Operations Vest police utility tactical vest by MHA Industry",
    material: "1000D REINFORCED NYLON",
    moq: "50 PCS",
    leadTime: "14 DAYS",
    features: [
      "Oversized front and rear hook-and-loop patch panels for POLICE / SECURITY placards",
      "Integrated universal radio holster with elastic cord and quick-release snap",
      "Duty belt attachment loops to anchor the vest firmly to standard 2-inch duty belts",
      "Multi-pocket layout: handcuff pouch, flashlight loop, dual utility compartments",
      "Heavy-duty front YKK zipper with dual reinforcement snap tabs",
      "High-reflective accent piping for low-light night-shift visibility"
    ],
    specifications: {
      material: "1000D High-Density Reinforced Nylon",
      weight: "1.10 kg",
      hardware: "YKK heavy-gauge front zipper and rust-resistant snaps",
      stitching: "Industrial heavy-duty nylon thread with double-row lockstitch",
      webbing: "Reinforced 1-inch nylon webbing across load-bearing zones"
    },
    applications: [
      "Municipal police patrol and municipal parking enforcement",
      "Airport, port, and critical infrastructure private security",
      "Hospital and educational campus security officers",
      "Private investigator and armed security transport operations"
    ],
    customizationOptions: [
      "Available in Tactical Black, Midnight Navy, Hi-Vis Yellow/Black split",
      "Custom agency badge embroidery and printed reflective lettering",
      "Internal pocket layout customization for body-worn cameras",
      "OEM private labeling, barcoding, and export packaging"
    ],
    oemDetails: "Direct factory OEM supply. Custom agency bids and international tenders supported with fast turnaround and sample fulfillment.",
    seoTitle: "Police Security Vest Manufacturer | MHA Security Operations | MHA Industry",
    metaDescription: "Factory direct police security vest manufacturer. The MHA Security Operations Vest delivers 1000D reinforced nylon, radio holsters, and OEM branding."
  },
  {
    id: "mha-quick-response-medical-pouch",
    name: "MHA Quick Response Medical Pouch",
    category: "BAGS & POUCHES",
    tag: "TACTICAL MEDICAL",
    shortDesc: "Compact tactical medical pouch engineered for rapid one-hand access to trauma supplies with MOLLE attachment and tear-away emergency release.",
    fullDesc: "The MHA Quick Response Medical Pouch is engineered for military combat medics, law enforcement patrol officers, and tactical emergency responders. Designed to hold critical life-saving trauma components—including arterial tourniquets, hemostatic gauze, pressure bandages, and chest seals—this pouch mounts securely to any MOLLE platform while enabling instant one-handed tear-away deployment in combat casualty care scenarios.",
    primaryKeyword: "tactical medical pouch manufacturer",
    secondaryKeywords: [
      "IFAK pouch manufacturer",
      "tear away medical pouch OEM",
      "military trauma pouch supplier",
      "tactical gear manufacturer Pakistan",
      "MOLLE medical pouch factory"
    ],
    img: "/n14.webp",
    gallery: ["/n14.webp", "/n14.webp"],
    altText: "MHA Quick Response Medical Pouch tactical trauma kit pouch by MHA Industry",
    material: "1000D CORDURA NYLON",
    moq: "100 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "Rapid one-hand access pull handle for immediate single-motion opening",
      "Universal MOLLE-compatible backing panel with tear-away Velcro platform",
      "Elastic organizing loops designed for tourniquets, bandages, and chest seals",
      "Color-coded red medical cross pull-tab for rapid identification under stress",
      "Water-resistant 1000D Cordura construction with drainage grommet on bottom",
      "Compact profile that mounts seamlessly onto vests, belts, or backpacks"
    ],
    specifications: {
      material: "1000D Mil-Spec Cordura Nylon",
      dimensions: "7.5 x 5.5 x 3.0 inches",
      weight: "0.26 kg",
      hardware: "YKK dual heavy-duty zippers with paracord pull tabs",
      stitching: "Mil-Spec bonded nylon thread with reinforced seams",
      webbing: "Mil-W-43668 nylon webbing with reinforced snaps"
    },
    applications: [
      "Individual First Aid Kit (IFAK) carriage on tactical vests and duty belts",
      "Vehicle emergency trauma kit mounting",
      "Tactical law enforcement patrol trauma response",
      "Civilian emergency rescue and search-and-rescue teams"
    ],
    customizationOptions: [
      "Color choices: Coyote Brown, OD Green, Black, Ranger Green, Safety Red",
      "Custom medical cross embroidery (Red, White, or IR reflective)",
      "Private label woven brand labels and custom interior organization loops",
      "Custom branded retail packaging, hangtags, and bulk cartons"
    ],
    oemDetails: "Direct factory manufacturing for tactical medical kit assemblers, defense brands, and medical wholesalers worldwide.",
    seoTitle: "Tactical Medical Pouch Manufacturer | MHA Quick Response IFAK | MHA Industry",
    metaDescription: "Factory direct tactical medical pouch manufacturer. The MHA Quick Response IFAK pouch offers 1000D Cordura, tear-away release, and custom OEM branding."
  },
  {
    id: "mha-tacmedic-elite-pouch",
    name: "MHA TacMedic Elite Pouch",
    category: "BAGS & POUCHES",
    tag: "ELITE MEDICAL",
    shortDesc: "High-capacity combat medical pouch designed for professional tactical medics with modular interior layout and heavy-duty water-resistant coating.",
    fullDesc: "The MHA TacMedic Elite Pouch is a field-proven trauma supply carrier designed for combat medics and tactical paramedics operating in hostile environments. Engineered with expanded volumetric capacity, this pouch accommodates extensive medical supplies including multiple tourniquets, airway adjuncts, decompression needles, and burn dressings. Built from genuine 1000D Cordura with water-resistant polyurethane backing.",
    primaryKeyword: "combat medical pouch manufacturer",
    secondaryKeywords: [
      "tactical paramedic pouch supplier",
      "high capacity IFAK manufacturer",
      "military medical pouch OEM",
      "TCCC pouch supplier",
      "custom tactical bag manufacturer"
    ],
    img: "/n12.webp",
    gallery: ["/n12.webp", "/n12.webp"],
    altText: "MHA TacMedic Elite Pouch high capacity combat medical carrier by MHA Industry",
    material: "1000D CORDURA NYLON",
    moq: "100 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "High-capacity modular interior with fold-out organization flap",
      "Heavy-duty water-resistant coating and seam-sealed perimeter construction",
      "Quick-pull emergency opening tab for rapid access in low-visibility conditions",
      "Dual MOLLE attachment panel compatible with all standard tactical platforms",
      "External shears sleeve with hook-and-loop security retention tab",
      "Reinforced bottom drainage eyelet for all-weather operational clearance"
    ],
    specifications: {
      material: "1000D Cordura Nylon with PU backing",
      dimensions: "8.5 x 6.0 x 3.5 inches",
      weight: "0.32 kg",
      hardware: "Dual YKK heavy-gauge self-repairing coil zippers",
      stitching: "Bar-tacked stress points with VT-295 nylon thread",
      closureSystem: "Dual zipper perimeter with quick-rip pull-handle"
    },
    applications: [
      "Tactical Combat Casualty Care (TCCC) combat medic kits",
      "Special operations medical personnel carriage",
      "Police tactical medical units and SWAT medics",
      "Aviation and maritime search-and-rescue medical supply"
    ],
    customizationOptions: [
      "Colors: Multicam, Coyote Brown, Ranger Green, Black, Safety Red",
      "Custom internal elastic webbing configurations for specific medical kits",
      "Private label branding, rubber patch logos, and custom woven tags",
      "Barcoding and custom box packaging for OEM distributors"
    ],
    oemDetails: "Supplied directly from factory floor in Sialkot, Pakistan. Guaranteed production consistency across bulk multi-thousand unit orders.",
    seoTitle: "Combat Medical Pouch Manufacturer | MHA TacMedic Elite | MHA Industry",
    metaDescription: "Factory direct combat medical pouch manufacturer. MHA TacMedic Elite pouch features 1000D Cordura, high-capacity fold-out interior, and OEM customization."
  },
  {
    id: "mha-medic-pro-pouch",
    name: "MHA Medic Pro Pouch",
    category: "BAGS & POUCHES",
    tag: "PRO SERIES",
    shortDesc: "Professional modular medical utility pouch for first responders with secure double-zip closure, reinforced MOLLE, and segmented interior.",
    fullDesc: "The MHA Medic Pro Pouch delivers an optimal balance between compact exterior dimensions and organized interior capacity. Engineered with segmented elastic loops, zippered mesh compartments, and hook-and-loop patch mounting, this pouch ensures medical supplies remain securely in place during high-speed tactical maneuvering. Built by MHA Industry to withstand extreme field friction and environmental wear.",
    primaryKeyword: "modular medical pouch manufacturer",
    secondaryKeywords: [
      "tactical utility pouch supplier",
      "EMS first responder pouch OEM",
      "military medical pouch factory",
      "custom tactical gear Pakistan",
      "MOLLE trauma pouch manufacturer"
    ],
    img: "/n13-removebg-preview.webp",
    gallery: ["/n13-removebg-preview.webp", "/n13.jpeg"],
    altText: "MHA Medic Pro Pouch professional modular first responder carrier by MHA Industry",
    material: "1000D CORDURA NYLON",
    moq: "100 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "YKK secure double-zip closure with silent paracord pulls",
      "Reinforced MOLLE webbing panel with high-tensile snap fasteners",
      "Segmented field-ready interior with zippered mesh pocket and elastic dividers",
      "External hook-and-loop patch mounting area for medical cross identifiers",
      "Weather-resistant 1000D Cordura shell with abrasion-resistant edge binding",
      "Internal lanyard clip for securing critical surgical tools or trauma shears"
    ],
    specifications: {
      material: "1000D Genuine Cordura Nylon",
      dimensions: "7.0 x 5.0 x 2.5 inches",
      weight: "0.22 kg",
      hardware: "YKK zippers and military-grade brass snaps",
      stitching: "High-tensile bonded nylon thread with double-stitched perimeter",
      lining: "Waterproof 210D Oxford nylon lining"
    },
    applications: [
      "Patrol officer personal trauma kits",
      "Tactical backpack external modular attachment",
      "Emergency medical vehicle equipment storage",
      "Search-and-rescue team first response medical carriage"
    ],
    customizationOptions: [
      "Fabric selections: 500D vs 1000D Cordura, Ripstop, or Ballistic Polyester",
      "Custom colorways and camouflage patterns",
      "Custom medical cross or agency patch embroidery",
      "Private label branding and custom retail blister/box packaging"
    ],
    oemDetails: "Direct factory OEM supply. Sample creation within 5-7 business days for wholesale evaluation.",
    seoTitle: "Modular Medical Pouch Manufacturer | MHA Medic Pro | MHA Industry",
    metaDescription: "Factory direct modular medical pouch manufacturer. The MHA Medic Pro features 1000D Cordura, segmented interior organization, and custom OEM manufacturing."
  },
  {
    id: "mha-medic-x-first-aid-backpack",
    name: "MHA MEDIC-X™ First Aid Backpack",
    category: "BAGS & POUCHES",
    tag: "TRAUMA RESPONSE",
    shortDesc: "Battlefield-tested trauma response backpack with modular quick-access compartments for first aid kits, evacuation gear, and TCCC medical supplies.",
    fullDesc: "The MHA MEDIC-X™ First Aid Backpack is a field-proven combat medical pack engineered for frontline military medics, disaster relief teams, and emergency rescue personnel. Developed with a full clamshell opening, the Medic-X provides immediate 180-degree visual access to all internal medical supplies. Featuring removable hook-and-loop color-coded pouches, external hydration storage, and an ergonomic load-bearing lumbar harness.",
    primaryKeyword: "military medical backpack manufacturer",
    secondaryKeywords: [
      "trauma response backpack OEM",
      "tactical medic backpack supplier",
      "TCCC medical bag manufacturer",
      "tactical backpack manufacturer Pakistan",
      "combat paramedic backpack factory"
    ],
    img: "/pp-2-removebg-preview.webp",
    gallery: ["/pp-2-removebg-preview.webp", "/pp-2.webp", "/pp-2.jpeg"],
    altText: "MHA Medic-X First Aid Backpack tactical trauma response pack manufactured by MHA Industry",
    material: "TCCC COMPLIANT 1000D NYLON",
    moq: "50 PCS",
    leadTime: "14-25 DAYS",
    features: [
      "Full 180-degree clamshell zipper opening for immediate triage deployment",
      "Includes 4 internal color-coded modular pouches with transparent vinyl windows",
      "Heavy-duty laser-cut MOLLE webbing on front and side panels for pouch expansion",
      "Contoured padded shoulder harness with adjustable sternum strap and load-lifters",
      "Reinforced padded lumbar waist belt that transfers heavy medical load to hips",
      "Integrated heavy-duty drag handle and top carry handle rated for 150 kg"
    ],
    specifications: {
      material: "1000D Ballistic Cordura Nylon",
      dimensions: "20 x 14 x 8 inches (35 Liter capacity)",
      weight: "2.20 kg (empty)",
      hardware: "Heavy-duty YKK #10 zippers and UTX Duraflex buckles",
      stitching: "Heavy-gauge bonded nylon thread, bar-tacked at all stress points",
      lining: "High-visibility neon yellow water-resistant interior lining"
    },
    applications: [
      "Military combat medic frontline casualty management",
      "Disaster response teams and emergency medical services (EMS)",
      "Helicopter rescue and airborne tactical medical crews",
      "Remote wilderness and expedition emergency response"
    ],
    customizationOptions: [
      "Colorways: Coyote Brown, Tactical Black, Ranger Green, Multicam, Safety Red",
      "Internal pouch sizing and layout tailored to customer supply checklists",
      "Custom agency branding, embroidered medical insignias, and rubber patch logos",
      "Custom export cartons and private label packaging"
    ],
    oemDetails: "Direct factory contract manufacturing with full quality inspection reports and international logistics handling.",
    seoTitle: "Military Medical Backpack Manufacturer | MHA Medic-X Trauma Pack | MHA Industry",
    metaDescription: "Factory direct military medical backpack manufacturer. The MHA Medic-X features 1000D Cordura, clamshell opening, modular pouches, and OEM branding."
  },
  {
    id: "mha-medic-x-trauma-backpack",
    name: "MHA MEDIC-X™ Trauma Backpack",
    category: "BAGS & POUCHES",
    tag: "EMS SERIES",
    shortDesc: "High-visibility emergency medical response backpack designed for paramedics, critical rescue operations, and rapid deployment in disaster zones.",
    fullDesc: "The MHA MEDIC-X™ Trauma Backpack EMS Series is engineered for civilian emergency medical services, disaster relief teams, and flight paramedics who operate in dynamic low-light and hazardous environments. Featuring high-visibility safety yellow Cordura with 3M reflective tape accents, this pack combines extreme weather protection with an organized internal compartment system that accelerates triage response times.",
    primaryKeyword: "EMS trauma backpack manufacturer",
    secondaryKeywords: [
      "paramedic medical backpack supplier",
      "high visibility medical bag OEM",
      "rescue trauma backpack factory",
      "tactical medical bag manufacturer",
      "custom paramedic equipment supplier"
    ],
    img: "/pp-3-removebg-preview.webp",
    gallery: ["/pp-3-removebg-preview.webp", "/pp-3.webp", "/pp-3.jpeg"],
    altText: "MHA Medic-X Trauma Backpack high-visibility EMS paramedic pack by MHA Industry",
    material: "HIGH-VIS 500D WATERPROOF NYLON",
    moq: "50 PCS",
    leadTime: "10-21 DAYS",
    features: [
      "High-visibility safety yellow exterior with 3M Scotchlite reflective tape bands",
      "Waterproof seam-sealed polyurethane-coated exterior with tarpaulin waterproof bottom",
      "Reflective paramedic Star of Life cross emblem for immediate field identification",
      "Integrated dual carry handles and heavy-duty padded shoulder straps",
      "Clear vinyl interior pockets allowing instant inventory verification without opening",
      "Dedicated external oxygen cylinder sleeve and IV infusion supply pockets"
    ],
    specifications: {
      material: "500D Waterproof High-Vis Nylon + Heavy Tarpaulin Base",
      dimensions: "22 x 15 x 9 inches (42 Liter capacity)",
      weight: "2.40 kg",
      hardware: "Waterproof reversed YKK zippers and Delrin quick-release hardware",
      stitching: "Reinforced double-needle lockstitch with sealed seams",
      closureSystem: "Full perimeter zipper with oversized glove-friendly pull loops"
    },
    applications: [
      "Municipal and commercial paramedic emergency response units",
      "Mass-casualty incident (MCI) and disaster response teams",
      "Aviation medical flight crews and search-and-rescue teams",
      "Industrial facility trauma safety teams and mining medical squads"
    ],
    customizationOptions: [
      "Available in High-Vis Yellow, Safety Orange, Emergency Red, Navy Blue",
      "Custom agency logo printing, reflective department lettering, and patch loops",
      "Modular interior divider adjustments for specialized monitoring gear",
      "Complete OEM private-label manufacturing and export shipping"
    ],
    oemDetails: "Direct factory OEM supply for medical gear brands and government tenders. Samples produced to exact customer technical specification sheets.",
    seoTitle: "EMS Trauma Backpack Manufacturer | Paramedic Pack | MHA Industry",
    metaDescription: "Factory direct EMS trauma backpack manufacturer. High-vis waterproof nylon, 3M reflective piping, modular triage compartments, and custom OEM branding."
  },
  {
    id: "mha-rapid-aid-ifak-pouch",
    name: "MHA RAPID-AID™ IFAK Pouch",
    category: "BAGS & POUCHES",
    tag: "IFAK SYSTEM",
    shortDesc: "Compact rapid-access Individual First Aid Kit (IFAK) pouch designed for quick deployment of lifesaving trauma supplies by military and police forces.",
    fullDesc: "The MHA RAPID-AID™ IFAK Pouch is an essential personal trauma carrier built for soldiers, law enforcement officers, and private defense personnel. Utilizing an ambidextrous quick-deploy tear-away design, the internal medical insert slides out smoothly with a single pull from either side, allowing wounded operators to treat themselves even in confined spaces. Manufactured by MHA Industry with reinforced 500D ballistic nylon.",
    primaryKeyword: "IFAK pouch manufacturer",
    secondaryKeywords: [
      "custom IFAK pouch manufacturer",
      "OEM IFAK pouch manufacturer",
      "tactical IFAK manufacturer",
      "tactical trauma pouch manufacturer",
      "individual first aid kit manufacturer",
      "bulk IFAK pouches",
      "IFAK pouch OEM supplier"
    ],
    img: "/pp-4-removebg-preview.webp",
    gallery: ["/pp-4-removebg-preview.webp", "/pp-4.webp", "/pp-4.jpeg"],
    altText: "MHA Rapid-Aid IFAK Pouch tactical individual first aid carrier manufactured by MHA Industry",
    material: "REINFORCED BALLISTIC 500D NYLON",
    moq: "100 PCS",
    leadTime: "14-21 DAYS",
    features: [
      "Two-piece system: outer MOLLE sleeve and ambidextrous slide-out medical tray",
      "External heavy-duty bungee retention loop for rapid-access tourniquet carriage",
      "Universal dual-mounting interface compatible with MOLLE belts and standard duty belts",
      "Laser-cut cross insignia with interchangeable red, white, and reflective inserts",
      "Internal elastic matrix securely holds combat gauze, chest seals, and decompression needles",
      "Lightweight compact form factor that prevents snagging in vehicles and doorways"
    ],
    specifications: {
      material: "500D Mil-Spec Cordura Nylon",
      dimensions: "7.0 x 4.5 x 2.0 inches",
      weight: "0.19 kg",
      hardware: "Military-grade hypalon and nylon components",
      stitching: "Bar-tacked stress points with high-tenacity nylon thread",
      closureSystem: "Friction-fit retention sleeve with dual grab handles"
    },
    applications: [
      "Standard-issue military soldier personal trauma loadout",
      "Law enforcement patrol officer duty belt carry",
      "Tactical vehicle operator compact IFAK mounting",
      "Private defense contractor personal medical kit"
    ],
    customizationOptions: [
      "Colorways: MultiCam, Coyote Brown, Ranger Green, Tactical Black, Wolf Grey",
      "Laser-cut vs. embroidered medical cross identifiers",
      "Custom interior elastic loop spacing tailored to specific IFAK component kits",
      "Private label branding, custom packaging, and barcode integration"
    ],
    oemDetails: "B2B factory direct manufacturing. Low MOQ and rapid delivery to defense brand distributors and wholesale suppliers.",
    seoTitle: "IFAK Pouch Manufacturer | MHA Rapid-Aid Tactical Carrier | MHA Industry",
    metaDescription: "Factory direct IFAK pouch manufacturer. The MHA Rapid-Aid delivers ambidextrous deployment, 500D Cordura, tourniquet retention, and OEM customization."
  },
  {
    id: "tactical-medical-bag",
    name: "Tactical Medical Bag",
    category: "BAGS & POUCHES",
    tag: "FIELD MEDIC",
    shortDesc: "Specialized tactical medical bag with modular internal organization for field-ready first responders, military units, and EMS teams.",
    fullDesc: "The Tactical Medical Bag is an indispensable piece of gear for squad combat life-savers, tactical paramedics, and SWAT medical support officers. Constructed from 500D Nomex and ballistic nylon, this bag features configurable padded internal dividers that protect delicate diagnostic equipment and medications while ensuring immediate access to hemorrhage-control supplies. Equipped with both heavy-duty carry handles and an adjustable padded shoulder strap.",
    primaryKeyword: "tactical medical bag manufacturer",
    secondaryKeywords: [
      "OEM tactical medical pouch manufacturer",
      "tactical medical pouch supplier",
      "EMS medical pouch manufacturer",
      "EMT pouch manufacturer",
      "military medical bag manufacturer",
      "wholesale tactical medical pouches"
    ],
    img: "/pp-15-removebg-preview.webp",
    gallery: ["/pp-15-removebg-preview.webp", "/pp-15.webp"],
    altText: "Tactical Medical Bag modular field responder kit bag manufactured by MHA Industry",
    material: "NOMEX / 500D NYLON",
    moq: "50 PCS",
    leadTime: "10 DAYS",
    features: [
      "Modular padded interior divider system with hook-and-loop adjustments",
      "Front administrative quick-access pocket for triage tags and diagnostic tools",
      "Reinforced heavy-duty grab handles on top and side for rapid grab-and-go",
      "Side MOLLE attachment rails for mounting external IFAKs and tourniquet pouches",
      "Removable ergonomic padded shoulder strap with metal swivel clips",
      "Abrasion-resistant rubber feet on bottom panel to prevent wear on rough terrain"
    ],
    specifications: {
      material: "500D Ballistic Nylon with Nomex blended elements",
      dimensions: "16 x 10 x 8 inches",
      weight: "1.15 kg",
      hardware: "Heavy-duty YKK zippers with oversized glove-friendly zipper pulls",
      stitching: "Box-stitched handle anchor points with bonded nylon thread",
      closureSystem: "Dual zipper top lid with full open perimeter"
    },
    applications: [
      "Squad-level combat life saver (CLS) medical support",
      "SWAT team secondary medical support bag",
      "Disaster response mobile trauma kit carriage",
      "Vehicle emergency response kit mounting"
    ],
    customizationOptions: [
      "Colors: Tactical Black, Coyote Brown, OD Green, Safety Red, Navy Blue",
      "Custom internal divider configurations and elastic supply loops",
      "Embroidered agency insignia and hook-and-loop patch areas",
      "OEM private-label branding, custom tags, and export packaging"
    ],
    oemDetails: "Direct factory OEM manufacturing. High-volume export capability to US, European, and Middle Eastern defense markets.",
    seoTitle: "Tactical Medical Bag Manufacturer | Field Medic Kit | MHA Industry",
    metaDescription: "Factory direct tactical medical bag manufacturer. The MHA Field Medic bag features modular dividers, 500D Nomex/nylon construction, and custom OEM branding."
  },
  {
    id: "mha-critical-care-trauma-kit-bag",
    name: "MHA Critical Care Trauma Kit Bag",
    category: "BAGS & POUCHES",
    tag: "TRAUMA KIT",
    shortDesc: "Comprehensive tactical medical backpack featuring rapid-access modular color-coded organizer pouches for emergency triage and frontline care.",
    fullDesc: "The MHA Critical Care Trauma Kit Bag is engineered for advanced tactical paramedics and combat surgical teams who require a mobile hospital in a single pack. Constructed with 1000D Cordura nylon, this backpack includes six removable color-coded organizational pouches that allow medics to immediately locate airway, breathing, circulation, and burn management supplies during mass-casualty triage.",
    primaryKeyword: "critical care medical backpack manufacturer",
    secondaryKeywords: [
      "trauma kit bag supplier",
      "combat paramedic backpack OEM",
      "color coded medical bag factory",
      "tactical backpack manufacturer Pakistan",
      "wholesale emergency medical bag"
    ],
    img: "/pp-16-nobg.webp",
    gallery: ["/pp-16.webp", "/pp-16.webp"],
    altText: "MHA Critical Care Trauma Kit Bag tactical medical backpack by MHA Industry",
    material: "1000D CORDURA NYLON",
    moq: "100 PCS",
    leadTime: "14 DAYS",
    features: [
      "Includes 6 modular color-coded interior pouches with clear vinyl windows",
      "Padded medical equipment dividers designed to protect sensitive monitoring devices",
      "Dedicated oxygen cylinder holder side pocket with secure buckle strap",
      "Rapid-access front trauma panel that folds flat for immediate ground triage",
      "Ergonomic padded shoulder harness and load-bearing lumbar belt",
      "Reflective safety piping and high-visibility zipper pull tabs"
    ],
    specifications: {
      material: "1000D Genuine Cordura Nylon",
      dimensions: "21 x 15 x 10 inches (45 Liter capacity)",
      weight: "2.60 kg",
      hardware: "YKK #10 zippers and heavy-duty acetal hardware",
      stitching: "High-density nylon thread, double-stitched perimeter seams",
      lining: "Waterproof 420D nylon interior lining"
    },
    applications: [
      "Tactical EMS (TEMS) mass-casualty response",
      "Combat search-and-rescue (CSAR) surgical support",
      "Municipal disaster relief and mobile triage teams",
      "Remote industrial and maritime critical care units"
    ],
    customizationOptions: [
      "Available in Tactical Black, Coyote Brown, Ranger Green, Safety Red",
      "Custom color pouch layouts and custom-printed medical categories",
      "Department badge embroidery and reflective patch areas",
      "Private label branding, custom packaging, and barcoding"
    ],
    oemDetails: "Direct factory OEM supply for defense medical suppliers and government procurement programs worldwide.",
    seoTitle: "Critical Care Trauma Bag Manufacturer | MHA Trauma Kit | MHA Industry",
    metaDescription: "Factory direct critical care trauma bag manufacturer. The MHA Critical Care pack offers 1000D Cordura, color-coded modular pouches, and custom OEM manufacturing."
  },
  {
    id: "mha-rapid-aid-responder-kit",
    name: "MHA RAPID-AID™ Responder Kit",
    category: "BAGS & POUCHES",
    tag: "FIRST RESPONDER",
    shortDesc: "Compact quick-tear tactical medical pouch in safety red with trauma shear slot and reflective warning strips for police, EMS, and tactical medics.",
    fullDesc: "The MHA RAPID-AID™ Responder Kit combines high-visibility safety styling with combat-tested tactical durability. Engineered in vibrant Safety Red 500D Cordura and ripstop nylon, this compact pouch provides dedicated slots for trauma shears, arterial tourniquets, pressure dressings, and chest seals. The quick-tear MOLLE attachment system enables responders to detach the entire kit in one motion to begin treatment immediately.",
    primaryKeyword: "first responder medical kit pouch manufacturer",
    secondaryKeywords: [
      "safety red IFAK pouch supplier",
      "EMS trauma pouch OEM",
      "paramedic tear away pouch factory",
      "tactical gear manufacturer Pakistan",
      "wholesale medical pouch supplier"
    ],
    img: "/pp-18-nobg.webp",
    gallery: ["/pp-18.webp", "/pp-18.webp"],
    altText: "MHA Rapid-Aid Responder Kit safety red tactical medical pouch by MHA Industry",
    material: "500D CORDURA / RIPSTOP NYLON",
    moq: "150 PCS",
    leadTime: "10 DAYS",
    features: [
      "Safety Red high-visibility exterior with silver reflective identification strips",
      "External trauma shear slot with reinforced snap security strap",
      "Quick-tear MOLLE attachment platform with heavy-duty hook-and-loop backing",
      "Elastic organizing channels designed for standard military and civilian trauma components",
      "Dual heavy-duty zippers with oversized paracord pulls for gloved operation",
      "Bottom drainage grommet preventing liquid accumulation in adverse conditions"
    ],
    specifications: {
      material: "500D Cordura Nylon with Ripstop Accents",
      dimensions: "7.5 x 5.0 x 2.5 inches",
      weight: "0.24 kg",
      hardware: "Heavy-duty Delrin zippers and brass snap fasteners",
      stitching: "High-tensile nylon thread with reinforced bar-tacks",
      closureSystem: "Full perimeter zipper with quick-access pull strap"
    },
    applications: [
      "Police department active shooter response trauma kit",
      "Municipal EMS and fire rescue personal medical carry",
      "Industrial facility and commercial safety first aid response",
      "Vehicle emergency response kit mounting"
    ],
    customizationOptions: [
      "Available in Safety Red, Royal Blue, High-Vis Yellow, Tactical Black",
      "Custom agency patch embroidery and reflective lettering",
      "Internal elastic loop customization to match specific medical supply lists",
      "Private label branding, barcodes, and custom retail packaging"
    ],
    oemDetails: "Direct factory OEM supply with flexible volume production and export logistics directly to international buyers.",
    seoTitle: "First Responder Medical Kit Pouch Manufacturer | MHA Industry",
    metaDescription: "Factory direct first responder medical kit pouch manufacturer. Safety Red 500D Cordura, quick-tear release, shear slot, and custom OEM manufacturing."
  },
  {
    id: "mha-responder-tq-pouch",
    name: "MHA Responder TQ Pouch",
    category: "BAGS & POUCHES",
    tag: "TOURNIQUET",
    shortDesc: "High-visibility MultiCam tourniquet holder with embroidered red TQ markings for rapid single-hand lifesaving medical access in combat and rescue.",
    fullDesc: "The MHA Responder TQ Pouch is built to hold standard windlass tourniquets (including CAT, SOFT-T, and SAM-XT) securely while enabling immediate single-handed extraction. Fabricated from 500D MultiCam nylon with an embroidered red 'TQ' cross emblem, this pouch mounts horizontally or vertically onto duty belts, plate carriers, and tactical backpacks.",
    primaryKeyword: "tourniquet pouch manufacturer",
    secondaryKeywords: [
      "tactical tourniquet pouch manufacturer",
      "MOLLE tourniquet pouch manufacturer",
      "tourniquet holder manufacturer",
      "CAT tourniquet pouch manufacturer",
      "custom tourniquet pouch manufacturer",
      "tourniquet pouch OEM",
      "wholesale tourniquet pouches"
    ],
    img: "/pp-22-nobg.webp",
    gallery: ["/pp-22.webp", "/pp-22.webp"],
    altText: "MHA Responder TQ Pouch tactical tourniquet holder by MHA Industry",
    material: "500D MULTICAM NYLON",
    moq: "200 PCS",
    leadTime: "10 DAYS",
    features: [
      "Single-hand rapid tourniquet access with ergonomic pull-tab",
      "High-visibility embroidered red 'TQ' medical marking for rapid recognition",
      "MultiCam pattern for tactical concealment in field combat operations",
      "Dual-directional mounting interface compatible with vertical MOLLE or horizontal duty belts",
      "Elastic side walls expand to fit all major military and civilian tourniquet models",
      "Protects the windlass and hook-and-loop strap from mud, UV degradation, and abrasion"
    ],
    specifications: {
      material: "500D Genuine MultiCam Nylon",
      dimensions: "6.0 x 2.5 x 1.75 inches",
      weight: "0.08 kg",
      hardware: "Military-grade hook-and-loop closure",
      stitching: "Mil-spec bonded nylon thread with reinforced seams",
      webbing: "1-inch mil-spec nylon webbing mounting strap"
    },
    applications: [
      "Individual soldier combat tourniquet carriage",
      "Law enforcement duty belt and plate carrier mounting",
      "Tactical paramedic and first responder emergency gear",
      "Range safety officer and firearms instructor loadouts"
    ],
    customizationOptions: [
      "Patterns: MultiCam, Coyote Brown, Ranger Green, Tactical Black, Safety Red",
      "Embroidered vs. PVC rubber 'TQ' insignia",
      "Private label woven tags and custom barcode hangtags",
      "Bulk export carton packaging for wholesale distributors"
    ],
    oemDetails: "Direct factory manufacturing with high-capacity monthly output and strict quality control standards.",
    seoTitle: "Tourniquet Pouch Manufacturer | MHA Responder TQ Holder | MHA Industry",
    metaDescription: "Factory direct tourniquet pouch manufacturer. The MHA Responder TQ Holder features 500D MultiCam nylon, single-hand rapid draw, and custom OEM manufacturing."
  },
  {
    id: "mha-medic-x-gen2-trauma-bag",
    name: "MHA MEDIC-X™ Gen 2 Trauma Bag",
    category: "BAGS & POUCHES",
    tag: "GEN 2 SERIES",
    shortDesc: "Expandable MultiCam modular backpack featuring detachable side organizers and lower utility compartments for combat medics and field trauma teams.",
    fullDesc: "The MHA MEDIC-X™ Gen 2 Trauma Bag represents next-generation field trauma load carriage for military combat medics and elite tactical rescue personnel. Engineered from 1000D MultiCam Cordura nylon, this expandable platform features detachable modular side organizers, a dedicated lower casualty-hypothermia gear compartment, and an internal organizing grid that maximizes carry volume while keeping critical supplies immediately accessible.",
    primaryKeyword: "expandable trauma bag manufacturer",
    secondaryKeywords: [
      "MultiCam combat medic pack supplier",
      "military medical backpack OEM",
      "Gen 2 trauma backpack factory",
      "tactical gear manufacturer Pakistan",
      "wholesale military medical bags"
    ],
    img: "/pp-25-nobg.webp",
    gallery: ["/pp-25.webp", "/pp-25.webp"],
    altText: "MHA Medic-X Gen 2 Trauma Bag expandable combat medical pack by MHA Industry",
    material: "1000D MULTICAM CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "Expandable main compartment with perimeter gusset zipper adding 10L capacity",
      "Dual detachable side organizer modules with quick-detach MOLLE interfaces",
      "Lower utility gear compartment designed for casualty blankets and litter systems",
      "Genuine MultiCam pattern offering multispectral concealment in diverse terrain",
      "Heavy-duty padded back panel with lumbar support and air-circulation channel",
      "Reinforced top and side carry handles for vehicle and aircraft transport"
    ],
    specifications: {
      material: "1000D Genuine MultiCam Cordura Nylon",
      dimensions: "22 x 16 x 10 inches (50 Liter expanded capacity)",
      weight: "2.85 kg",
      hardware: "Heavy-duty YKK zippers and National Molding hardware",
      stitching: "Bonded nylon thread with reinforced bar-tacks throughout",
      lining: "High-visibility water-resistant 420D nylon interior"
    },
    applications: [
      "Special Operations Forces (SOF) combat medic deployments",
      "Disaster response and search-and-rescue operations in rough terrain",
      "Aeromedical evacuation and rotary-wing extraction teams",
      "Military peacekeeping and extended-mission medical support"
    ],
    customizationOptions: [
      "Colorways: MultiCam, Coyote Brown, Ranger Green, Tactical Black",
      "Custom internal modular pouch layouts tailored to medical protocols",
      "Private label branding, embroidered insignia, and rubber patch logos",
      "Custom packaging with barcoded export cartons"
    ],
    oemDetails: "Direct factory OEM manufacturing. Complete technical data packages and sample prototypes delivered for wholesale evaluation.",
    seoTitle: "Expandable Trauma Bag Manufacturer | MHA Medic-X Gen 2 | MHA Industry",
    metaDescription: "Factory direct expandable trauma bag manufacturer. The MHA Medic-X Gen 2 offers 1000D MultiCam Cordura, detachable modules, and custom OEM manufacturing."
  },
  {
    id: "mha-police-range-bag",
    name: "MHA Police Range Bag",
    category: "BAGS & POUCHES",
    tag: "LAW ENFORCEMENT",
    shortDesc: "Spacious black tactical range bag with dual handles, side compartments, and ID panel for ammunition, sidearms, and gear transport.",
    fullDesc: "The MHA Police Range Bag is engineered specifically for law enforcement officers, firearms instructors, and tactical shooting teams. Fabricated from heavy-duty 1000D ballistic nylon, this bag features a cavernous central compartment with padded removable dividers to safeguard pistols and hearing protection, along with dual zippered side pockets for ammunition boxes and cleaning kits.",
    primaryKeyword: "police range bag manufacturer",
    secondaryKeywords: [
      "tactical magazine pouch manufacturer",
      "custom magazine pouch manufacturer",
      "ammo pouch manufacturer",
      "tactical ammo pouch manufacturer",
      "wholesale magazine pouches"
    ],
    img: "/pp-24-nobg.webp",
    gallery: ["/pp-24.webp", "/pp-24.webp"],
    altText: "MHA Police Range Bag tactical firearm and ammunition bag manufactured by MHA Industry",
    material: "1000D BALLISTIC NYLON",
    moq: "100 PCS",
    leadTime: "14 DAYS",
    features: [
      "Padded central compartment with customizable removable divider panels",
      "Dual exterior zippered compartments with individual padded pistol sleeves",
      "Integrated elastic magazine retention loops for up to 8 pistol/rifle mags",
      "Clear vinyl identification card window for departmental officer ID",
      "Heavy-duty wrap-around web carry handles with padded hook-and-loop wrap",
      "Removable non-slip padded shoulder strap with heavy-duty metal swivel clips"
    ],
    specifications: {
      material: "1000D Ballistic Nylon with water-repellent coating",
      dimensions: "18 x 12 x 10 inches",
      weight: "1.40 kg",
      hardware: "Lockable YKK dual zippers and heavy-duty steel D-rings",
      stitching: "Heavy nylon thread with box-X reinforced handle anchor points",
      lining: "Padded high-density closed-cell foam with polyester lining"
    },
    applications: [
      "Police academy firearms qualifications and range duty",
      "Law enforcement patrol officer transition and gear transport",
      "Tactical shooting competitions and club training",
      "Armorer tool and weapons maintenance kit transport"
    ],
    customizationOptions: [
      "Colors: Tactical Black, Midnight Navy, Coyote Tan, OD Green",
      "Custom agency patch embroidery and screen-printed department logos",
      "Internal divider configuration tailored to specific equipment sets",
      "Private label branding, hangtags, and bulk export packaging"
    ],
    oemDetails: "Direct factory OEM supply for police equipment distributors and commercial shooting sports brands.",
    seoTitle: "Police Range Bag Manufacturer | Tactical Shooting Bag | MHA Industry",
    metaDescription: "Factory direct police range bag manufacturer. 1000D ballistic nylon, padded pistol sleeves, lockable YKK zippers, and custom OEM manufacturing."
  },
  {
    id: "mha-titan-police-duty-bag",
    name: "MHA TITAN Police Duty Bag",
    category: "BAGS & POUCHES",
    tag: "TITAN SERIES",
    shortDesc: "Heavy-duty tactical gear bag featuring front laser-cut MOLLE panel, large loop area for ID patches, and dual zippered side pockets.",
    fullDesc: "The MHA TITAN Police Duty Bag is designed as the ultimate mobile equipment organizer for patrol vehicle front seats and tactical equipment lockers. Fabricated from rugged 1000D ballistic nylon, the Titan features a modern laser-cut MOLLE front panel for modular pouch attachment, a large loop area for agency callsign patches, and reinforced structural sidewalls that keep the bag upright even when partially loaded.",
    primaryKeyword: "police patrol duty bag manufacturer",
    secondaryKeywords: [
      "tactical gear bag supplier",
      "law enforcement patrol bag OEM",
      "laser cut tactical bag factory",
      "police vehicle seat bag supplier",
      "custom tactical duffel manufacturer"
    ],
    img: "/pp-31-nobg.webp",
    gallery: ["/pp-31.webp", "/pp-31.webp"],
    altText: "MHA Titan Police Duty Bag tactical vehicle patrol bag manufactured by MHA Industry",
    material: "1000D BALLISTIC NYLON",
    moq: "100 PCS",
    leadTime: "14 DAYS",
    features: [
      "Front laser-cut MOLLE attachment panel for custom pouch expansion",
      "Large hook-and-loop ID patch area for high-visibility agency placards",
      "Rigid internal sidewall inserts keep the bag upright and accessible",
      "Dual reinforced zippered side pockets for radio, handcuffs, and flashlight",
      "Water-resistant YKK zipper closures with glove-friendly cord pulls",
      "Adjustable vehicle headrest mounting strap for securing bag to passenger seat"
    ],
    specifications: {
      material: "1000D Ballistic Nylon + Composite Laser-Cut Laminate",
      dimensions: "20 x 13 x 11 inches",
      weight: "1.75 kg",
      hardware: "YKK heavy-gauge zippers and Duraflex acetal clips",
      stitching: "High-tensile bonded nylon thread with reinforced seams",
      lining: "210D polyurethane-coated nylon lining"
    },
    applications: [
      "Patrol vehicle passenger seat operational gear storage",
      "Tactical officer trunk organizer and equipment transport",
      "Special forces deployable gear bag",
      "K9 unit handler equipment and training supply transport"
    ],
    customizationOptions: [
      "Colorways: Tactical Black, Midnight Navy, Ranger Green, Coyote Brown",
      "Custom agency reflective heat-transfers and embroidered emblems",
      "Internal organizer divider layouts tailored to customer specifications",
      "Private label branding, custom packaging, and barcode integration"
    ],
    oemDetails: "Direct factory OEM contract manufacturing with comprehensive quality assurance and direct worldwide export handling.",
    seoTitle: "Police Patrol Duty Bag Manufacturer | MHA Titan Bag | MHA Industry",
    metaDescription: "Factory direct police patrol duty bag manufacturer. The MHA Titan features 1000D ballistic nylon, laser-cut MOLLE, rigid sidewalls, and OEM branding."
  },
  {
    id: "mha-police-duty-bag",
    name: "MHA Police Duty Bag",
    category: "BAGS & POUCHES",
    tag: "PATROL DUTY",
    shortDesc: "Spacious tactical duffel bag with interior tool loops, mesh organizing pockets, and dual padded pistol sleeves for patrol officers.",
    fullDesc: "The MHA Police Duty Bag is an essential tactical duffel engineered to carry an officer's complete daily loadout—including body armor carriers, duty belts, ticket books, flashlights, and sidearms. Constructed from high-tenacity 1000D ballistic nylon, this bag incorporates an abrasion-resistant reinforced base, interior elastic tool loops, and dual padded pistol compartments for secure transportation.",
    primaryKeyword: "tactical duty duffel bag manufacturer",
    secondaryKeywords: [
      "police gear duffel supplier",
      "law enforcement duty bag OEM",
      "patrol officer bag factory",
      "tactical gear manufacturer Pakistan",
      "wholesale police equipment bag"
    ],
    img: "/pp-34-nobg.webp",
    gallery: ["/pp-34.webp", "/pp-34.webp"],
    altText: "MHA Police Duty Bag tactical duffel bag manufactured by MHA Industry",
    material: "1000D BALLISTIC NYLON",
    moq: "100 PCS",
    leadTime: "14 DAYS",
    features: [
      "Cavernous central compartment with dual padded pistol sleeve compartments",
      "Interior tool loop organization system for batons, flashlights, and pens",
      "Dual exterior zippered side organizing pockets with breathable mesh",
      "Anti-abrasion reinforced base panel with heavy rubber protective feet",
      "Wrap-around load-bearing webbing handles with padded Velcro grip",
      "Removable ergonomic shoulder strap with contoured non-slip padding"
    ],
    specifications: {
      material: "1000D Ballistic Nylon",
      dimensions: "22 x 14 x 12 inches (55 Liter capacity)",
      weight: "1.65 kg",
      hardware: "Heavy-duty YKK #10 zippers and metal swivel hooks",
      stitching: "Box-X reinforced handle connections and double-stitched seams",
      closureSystem: "U-shaped main zipper opening for unobstructed gear access"
    },
    applications: [
      "Police patrol shift gear transport and trunk storage",
      "Law enforcement academy training bag",
      "Tactical security guard equipment carry",
      "Firearms and tactical range gear storage"
    ],
    customizationOptions: [
      "Colors: Tactical Black, Midnight Navy, Olive Drab, Coyote Tan",
      "Custom agency identification embroidery and reflective lettering",
      "Custom divider options and internal pocket configurations",
      "OEM private labeling, barcodes, and export carton packaging"
    ],
    oemDetails: "Direct factory manufacturing for police supply distributors and international tender procurement programs.",
    seoTitle: "Tactical Duty Duffel Bag Manufacturer | MHA Police Bag | MHA Industry",
    metaDescription: "Factory direct tactical duty duffel bag manufacturer. The MHA Police Duty Bag features 1000D ballistic nylon, padded pistol sleeves, and custom OEM branding."
  },
  {
    id: "mha-deployment-gear-duffel-bag",
    name: "MHA Deployment Gear Duffel Bag",
    category: "BAGS & POUCHES",
    tag: "DEPLOYMENT BAG",
    shortDesc: "Heavy-duty camouflage tactical deployment gear duffel bag with reinforced carry straps, multiple compartments, and modular MOLLE webbing.",
    fullDesc: "The MHA Deployment Gear Duffel Bag is engineered for military personnel, defense contractors, and tactical teams embarking on extended overseas deployments. Fabricated from genuine 1000D Cordura nylon in tactical camouflage, this bag features heavy-duty padded backpack shoulder straps that allow the duffel to be carried on the back during rapid transit, along with multiple zippered compartments and external MOLLE webbing.",
    primaryKeyword: "military deployment duffel bag manufacturer",
    secondaryKeywords: [
      "tactical deployment bag supplier",
      "military gear duffel OEM",
      "camouflage duffel bag factory",
      "tactical backpack manufacturer Pakistan",
      "wholesale military deployment luggage"
    ],
    img: "/duffel-bag.webp",
    gallery: ["/duffel-bag.webp", "/duffel-bag.webp"],
    altText: "MHA Deployment Gear Duffel Bag military camouflage tactical bag by MHA Industry",
    material: "1000D CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "Concealable ergonomic padded backpack straps for dual-mode carry (duffel or backpack)",
      "High-capacity main compartment with heavy-duty lockable YKK dual zippers",
      "Dual zippered end pockets for boots, helmet, or wet gear separation",
      "Laser-cut and reinforced MOLLE side webbing for external pouch mounting",
      "Abrasion-resistant reinforced bottom panel with heavy water-resistant coating",
      "Clear vinyl document pocket on top lid for deployment travel orders"
    ],
    specifications: {
      material: "1000D Mil-Spec Cordura Nylon",
      dimensions: "30 x 15 x 14 inches (90 Liter capacity)",
      weight: "2.30 kg",
      hardware: "Lockable YKK #10 zippers and UTX Duraflex hardware",
      stitching: "Heavy-gauge bonded nylon thread, box-X stitched strap anchors",
      webbing: "High-tensile mil-spec nylon webbing rated to 2,000 lbs"
    },
    applications: [
      "Military deployment and overseas troop rotation",
      "Tactical team cross-country mobilization and travel",
      "Disaster relief personnel equipment deployment",
      "Search-and-rescue team heavy equipment transport"
    ],
    customizationOptions: [
      "Patterns: MultiCam, Woodland Camo, Coyote Brown, Tactical Black, OD Green",
      "Volume adjustments from 70L to 120L capacity",
      "Custom agency branding, embroidered unit insignia, and name tape loops",
      "OEM private-label manufacturing and export carton packaging"
    ],
    oemDetails: "Direct factory OEM supply. Full export compliance documentation, batch testing, and direct container shipping provided.",
    seoTitle: "Military Deployment Duffel Bag Manufacturer | MHA Industry",
    metaDescription: "Factory direct military deployment duffel bag manufacturer. 1000D Cordura, dual backpack carry mode, 90L capacity, and custom OEM manufacturing."
  },
  {
    id: "gen2-laser-molle-military-medical-backpack",
    name: "Gen 2 Laser MOLLE Military Medical Backpack",
    category: "BAGS & POUCHES",
    tag: "GEN 2 LASER",
    shortDesc: "Next-generation laser-cut MOLLE military medical backpack with modular layout and optimized load distribution for combat medics.",
    fullDesc: "The Gen 2 Laser MOLLE Military Medical Backpack represents advanced technical engineering for combat medics, airborne rescue personnel, and tactical medical operators. Built from high-durability NYCO ripstop and 1000D nylon, this pack incorporates continuous laser-cut MOLLE composite panels that reduce weight while providing seamless attachment points for auxiliary trauma pouches. The internal layout is fully customizable with padded modular dividers.",
    primaryKeyword: "laser cut military medical backpack manufacturer",
    secondaryKeywords: [
      "Gen 2 combat medic pack supplier",
      "tactical medical backpack OEM",
      "NYCO ripstop medical bag factory",
      "military trauma backpack Pakistan",
      "custom tactical backpack manufacturer"
    ],
    img: "/pp-8-removebg-preview.webp",
    gallery: ["/pp-8-removebg-preview.webp", "/pp-8.jpeg"],
    altText: "Gen 2 Laser MOLLE Military Medical Backpack manufactured by MHA Industry",
    material: "NYCO RIPSTOP / 1000D NYLON",
    moq: "200 PCS",
    leadTime: "21 DAYS",
    features: [
      "Gen 2 laser-cut composite MOLLE panel system for extreme weight savings",
      "Full clamshell 180-degree opening for unobstructed access to medical gear",
      "Modular internal medical compartment layout with hook-and-loop organizers",
      "Padded air-mesh back panel with contoured lumbar and scapular support",
      "Quick-access top carry handle and administrative zipper compartment",
      "Integrated hydration bladder compartment with dual hose routing ports"
    ],
    specifications: {
      material: "50/50 NYCO Ripstop + 1000D Nylon Composite",
      dimensions: "21 x 13 x 8 inches (36 Liter capacity)",
      weight: "1.95 kg",
      hardware: "Low-profile ITW Nexus Mil-Spec hardware and YKK zippers",
      stitching: "Reinforced box stitching with bonded nylon thread",
      lining: "Waterproof 210D ripstop nylon interior"
    },
    applications: [
      "Airborne and air-assault combat medic operations",
      "Special forces long-range tactical medical missions",
      "Tactical law enforcement emergency rescue teams",
      "Disaster relief mobile trauma response units"
    ],
    customizationOptions: [
      "Colors: MultiCam, Ranger Green, Coyote Brown, Tactical Black, Wolf Grey",
      "Custom internal pouch kits and transparent vinyl modules",
      "Private label branding, custom logo laser-etching, and packaging",
      "Custom volume configurations (30L, 36L, 45L)"
    ],
    oemDetails: "Direct factory manufacturing with comprehensive technical QA protocols and export logistics directly to international buyers.",
    seoTitle: "Laser Cut Military Medical Backpack Manufacturer | Gen 2 | MHA Industry",
    metaDescription: "Factory direct laser cut military medical backpack manufacturer. NYCO ripstop/1000D nylon, clamshell opening, modular pouches, and OEM branding."
  },
  {
    id: "mha-core-utility-pouch",
    name: "MHA CORE™ Utility Pouch",
    category: "BAGS & POUCHES",
    tag: "UTILITY POUCH",
    shortDesc: "Heavy-duty tactical utility pouch for organizing field gear, tools, and accessories with universal MOLLE attachment for vests and packs.",
    fullDesc: "The MHA CORE™ Utility Pouch is an all-purpose modular organizer designed for military operators, law enforcement personnel, and outdoor survivalists. Built from tactical-grade 500D nylon with a water-resistant finish, this pouch attaches securely to any standard MOLLE or PALS grid on plate carriers, duty belts, and tactical backpacks, providing dependable storage for night vision optics, batteries, multi-tools, or rations.",
    primaryKeyword: "tactical utility pouch manufacturer",
    secondaryKeywords: [
      "MOLLE utility pouch supplier",
      "military general purpose pouch OEM",
      "custom tactical pouch factory",
      "tactical gear manufacturer Pakistan",
      "wholesale tactical pouches"
    ],
    img: "/pp-5-removebg-preview.webp",
    gallery: ["/pp-5-removebg-preview.webp", "/pp-5.jpeg"],
    altText: "MHA Core Utility Pouch tactical general purpose pouch by MHA Industry",
    material: "TACTICAL GRADE 500D NYLON",
    moq: "200 PCS",
    leadTime: "7-14 DAYS",
    features: [
      "Universal MOLLE back attachment panel with heavy-duty snap straps",
      "Smooth-action YKK heavy-duty zipper closure with paracord pulls",
      "Interior mesh organizer pocket and elastic retention bands for small tools",
      "Water-resistant polyurethane fabric treatment with bottom drainage eyelet",
      "Front hook-and-loop loop panel for callsign and morale patch mounting",
      "Reinforced edge binding preventing fraying during aggressive tactical use"
    ],
    specifications: {
      material: "500D Tactical Grade Nylon",
      dimensions: "6.5 x 5.0 x 2.5 inches",
      weight: "0.14 kg",
      hardware: "YKK coil zipper and mil-spec snap fasteners",
      stitching: "Heavy-duty nylon thread with reinforced bar-tacks",
      closureSystem: "Dual zipper top-and-side opening"
    },
    applications: [
      "General purpose field equipment and navigation gear storage",
      "Night vision optics (NVG) and battery carriage",
      "Tactical vest front administrative expansion",
      "Duty belt supplemental gear organization"
    ],
    customizationOptions: [
      "Colorways: Coyote Brown, OD Green, Tactical Black, MultiCam, Wolf Grey",
      "Custom dimensions and internal divider configurations",
      "Private label branding, woven tags, and barcode hangtags",
      "Bulk export carton packaging for wholesale distributors"
    ],
    oemDetails: "Direct factory volume production in Pakistan. Highly competitive unit pricing on high-volume contract orders.",
    seoTitle: "Tactical Utility Pouch Manufacturer | MHA Core Pouch | MHA Industry",
    metaDescription: "Factory direct tactical utility pouch manufacturer. The MHA Core features 500D tactical nylon, universal MOLLE backing, and custom OEM manufacturing."
  },
  {
    id: "tactical-rescue-stretcher",
    name: "Tactical Rescue Stretcher",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "RESCUE GEAR",
    shortDesc: "High-strength lightweight tactical rescue stretcher designed for rapid casualty evacuation in active combat zones and emergency rescue scenarios.",
    fullDesc: "The Tactical Rescue Stretcher is an indispensable casualty evacuation system engineered for military combat search-and-rescue teams, disaster relief agencies, and tactical emergency medical personnel. Constructed from reinforced thermoplastic polyurethane (TPU) and high-tensile load-bearing webbing, this stretcher allows rapid single-operator or multi-rescuer casualty extraction across rough combat terrain, stairwells, and rubble. Compact roll-up design allows easy carriage on tactical packs.",
    primaryKeyword: "tactical rescue stretcher manufacturer",
    secondaryKeywords: [
      "combat casualty evacuation stretcher supplier",
      "military rescue litter OEM",
      "roll up tactical stretcher factory",
      "emergency evacuation stretcher manufacturer",
      "custom tactical rescue gear Pakistan"
    ],
    img: "/stretcher-removebg-preview.webp",
    gallery: ["/stretcher-removebg-preview.webp", "/stretcher.webp"],
    altText: "Tactical Rescue Stretcher combat casualty evacuation litter by MHA Industry",
    material: "REINFORCED TPU / HEAVY-DUTY WEBBING",
    moq: "50 PCS",
    leadTime: "10 DAYS",
    features: [
      "Reinforced flexible TPU load-bearing shell that slides easily across rough terrain",
      "Multiple heavy-duty ergonomic carry handles along perimeter for multi-rescuer carry",
      "Integrated casualty restraint straps with quick-release aviation-grade buckles",
      "Compact roll-up design with retention straps for mounting onto tactical backpacks",
      "Smooth non-porous surface that is easily decontaminated and sanitized",
      "Head and foot drag loops allowing single-rescuer emergency dragging"
    ],
    specifications: {
      material: "Heavy-Duty Reinforced TPU Sheet + Mil-Spec Nylon Webbing",
      dimensions: "84 x 24 inches (Open) / 24 x 8 inches (Rolled)",
      weight: "3.20 kg",
      hardware: "High-tensile acetal and steel alloy quick-release buckles",
      stitching: "Multi-row industrial bar-tack stitching across all handle points",
      weightCapacity: "Tested to 250 kg (550 lbs) static payload"
    },
    applications: [
      "Combat casualty evacuation (CASEVAC) in hostile zones",
      "Urban search-and-rescue (USAR) in collapsed structures",
      "Confined space rescue and helicopter hoist operations",
      "Maritime port and shipboard casualty extraction"
    ],
    customizationOptions: [
      "Color choices: Tactical OD Green, Coyote Tan, Rescue Orange, Black",
      "Custom agency branding, stencil lettering, and identification patches",
      "Dedicated storage bag with backpack carry harness",
      "OEM private-label manufacturing and bulk export packaging"
    ],
    oemDetails: "Direct factory OEM contract manufacturing. Built to strict international evacuation safety standards.",
    seoTitle: "Tactical Rescue Stretcher Manufacturer | Combat Litter | MHA Industry",
    metaDescription: "Factory direct tactical rescue stretcher manufacturer. Reinforced TPU construction, compact roll-up design, 250kg payload capacity, and OEM branding."
  },
  {
    id: "mha-combat-rescue-stretcher",
    name: "MHA Combat Rescue Stretcher",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "COMBAT RESCUE",
    shortDesc: "Heavy-duty lightweight tactical rescue stretcher designed for rapid casualty evacuation in active combat zones and tactical field operations.",
    fullDesc: "The MHA Combat Rescue Stretcher is built for frontline military infantry, special operations medics, and tactical law enforcement teams who must evacuate casualties under hostile fire. Fabricated from high-strength 500D Cordura nylon with reinforced structural cross-webbing, this lightweight foldable stretcher folds into a compact bundle that fits inside standard tactical vehicle racks or backpack hydration sleeves.",
    primaryKeyword: "combat rescue stretcher manufacturer",
    secondaryKeywords: [
      "military foldable litter supplier",
      "tactical casualty evacuation stretcher OEM",
      "combat medic stretcher factory",
      "lightweight tactical litter manufacturer",
      "custom defense rescue equipment"
    ],
    img: "/pp-9-removebg-preview.webp",
    gallery: ["/pp-9-removebg-preview.webp", "/pp-9.webp"],
    altText: "MHA Combat Rescue Stretcher lightweight tactical field litter by MHA Industry",
    material: "500D CORDURA / REINFORCED NYLON",
    moq: "50 PCS",
    leadTime: "14 DAYS",
    features: [
      "Military-grade 500D Cordura nylon shell with reinforced cross-webbing matrix",
      "Foldable compact field storage configuration for minimal carry footprint",
      "Dual drag handles and multiple perimeter carry loops for flexible casualty transport",
      "Chemical-resistant and waterproof surface treatment for rapid decontamination",
      "Integrated casualty chest and leg securing straps with quick-release buckles",
      "Supports static loads up to 200 kg with zero fabric stretching"
    ],
    specifications: {
      material: "500D Cordura Nylon + High-Tensile 2-inch Webbing",
      dimensions: "78 x 22 inches (Extended) / 12 x 10 x 3 inches (Folded)",
      weight: "1.65 kg",
      hardware: "High-impact polymer quick-release side-squeeze clips",
      stitching: "Box-X reinforced handle connections with bonded nylon thread",
      weightCapacity: "200 kg (440 lbs)"
    },
    applications: [
      "Frontline combat casualty evacuation in hostile fire zones",
      "SWAT team tactical emergency evacuation",
      "Border security patrol and remote outpost medical rescue",
      "Aviation and maritime emergency casualty handling"
    ],
    customizationOptions: [
      "Colorways: Coyote Brown, OD Green, Tactical Black, MultiCam",
      "Addition of thermal casualty retention blankets",
      "Custom agency branding, woven labels, and stencil lettering",
      "OEM private labeling and customized export cartons"
    ],
    oemDetails: "Direct factory OEM supply. Rapid sample turnaround and high-volume container shipment capabilities.",
    seoTitle: "Combat Rescue Stretcher Manufacturer | MHA Tactical Litter | MHA Industry",
    metaDescription: "Factory direct combat rescue stretcher manufacturer. 500D Cordura, compact foldable design, 200kg load capacity, and custom OEM manufacturing."
  },
  {
    id: "mha-tactical-rifle-transport-case",
    name: "MHA Tactical Rifle Transport Case",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "TRANSPORT CASE",
    shortDesc: "Heavy-duty MultiCam padded rifle transport case equipped with laser-cut MOLLE webbing and reinforced carry straps for military and LE operators.",
    fullDesc: "The MHA Tactical Rifle Transport Case is engineered for military snipers, law enforcement tactical teams, and competitive marksmen who require secure, discreet, and shock-resistant transport of precision rifles and carbines. Constructed from genuine 1000D MultiCam Cordura nylon with thick closed-cell foam padding, this case features integrated internal hook-and-loop tie-down straps, exterior laser-cut MOLLE panels, and lockable heavy-duty dual zippers.",
    primaryKeyword: "tactical rifle case manufacturer",
    secondaryKeywords: [
      "military gun case supplier",
      "padded rifle bag OEM",
      "laser cut rifle transport case factory",
      "tactical gear manufacturer Pakistan",
      "custom firearm transport bag"
    ],
    img: "/pp-29-nobg.webp",
    gallery: ["/pp-29.webp", "/pp-29.webp"],
    altText: "MHA Tactical Rifle Transport Case padded MultiCam gun case by MHA Industry",
    material: "1000D MULTICAM CORDURA NYLON",
    moq: "50 PCS",
    leadTime: "15 DAYS",
    features: [
      "Thick 20mm closed-cell foam padding for 360-degree impact and drop protection",
      "External laser-cut composite MOLLE webbing for attaching magazine and suppressor pouches",
      "Dual reinforced wrap-around carry handles and detachable padded shoulder strap",
      "Internal adjustable hook-and-loop tie-down straps securing rifle barrels and stocks",
      "Lockable heavy-duty YKK dual zippers compatible with TSA and airport padlocks",
      "Exterior zippered administrative compartment for optics, logbooks, and cleaning kits"
    ],
    specifications: {
      material: "1000D Genuine MultiCam Cordura Nylon",
      dimensions: "42 x 13 x 3.5 inches (Available in 36, 42, and 48 inch lengths)",
      weight: "2.10 kg",
      hardware: "Lockable YKK #10 zippers and heavy-duty steel D-rings",
      stitching: "Industrial nylon thread with box-X reinforced strap connections",
      lining: "Scratch-resistant soft polyester tricot interior lining"
    },
    applications: [
      "Military sniper and designated marksman rifle transport",
      "Law enforcement SWAT sniper weapon deployment",
      "Commercial firearm brand OEM branded soft cases",
      "Air travel and vehicle transport of tactical carbines"
    ],
    customizationOptions: [
      "Lengths: 36 inches (Carbine), 42 inches (Standard), 48 inches (Sniper)",
      "Patterns: MultiCam, Coyote Brown, Ranger Green, Tactical Black",
      "Custom embroidered company logos, rubber patches, and debossed leather accents",
      "Private label branding, custom hangtags, and retail box packaging"
    ],
    oemDetails: "Direct factory OEM contract manufacturing. Custom dimensions and private label branding available for gun manufacturers and tactical distributors.",
    seoTitle: "Tactical Rifle Case Manufacturer | MHA Transport Bag | MHA Industry",
    metaDescription: "Factory direct tactical rifle case manufacturer. 1000D MultiCam Cordura, 20mm foam protection, laser-cut MOLLE, lockable zippers, and OEM branding."
  },
  {
    id: "mha-gen2-police-utility-gear-belt",
    name: "MHA Gen 2 Police Utility & Gear Belt",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "DUTY BELT",
    shortDesc: "Reinforced Gen 2 duty belt equipped with modular quick-access gear pouches for law enforcement and tactical security operators.",
    fullDesc: "The MHA Gen 2 Police Utility & Gear Belt is engineered to support the demanding weight loads carried by modern patrol officers and tactical security personnel. Built from multi-layered reinforced ballistic nylon webbing with an internal high-density polymer stiffener, this belt prevents rolling and sagging under heavy holsters, magazines, radios, and handcuffs. Features a triple-retention quick-release buckle and compatibility with all standard police duty belt accessories.",
    primaryKeyword: "police duty belt manufacturer",
    secondaryKeywords: [
      "tactical utility belt supplier",
      "law enforcement duty belt OEM",
      "reinforced nylon gun belt factory",
      "tactical gear manufacturer Pakistan",
      "wholesale police equipment belt"
    ],
    img: "/pp-20-nobg.webp",
    gallery: ["/pp-20.webp", "/pp-20.webp"],
    altText: "MHA Gen 2 Police Utility and Gear Belt tactical duty belt by MHA Industry",
    material: "REINFORCED BALLISTIC NYLON WEBBING",
    moq: "100 PCS",
    leadTime: "12 DAYS",
    features: [
      "Multi-layer high-tensile ballistic nylon webbing with non-stretch internal core",
      "Internal polymer stiffener prevents sagging when carrying heavy duty gear",
      "Triple-retention shatterproof polymer safety buckle prevents accidental release",
      "Micro-adjustable hook-and-loop lining for precision operator waist sizing",
      "Includes complete 4-piece set of duty belt keepers with dual brass snaps",
      "Compatible with standard 2-inch and 2.25-inch police duty holsters and pouches"
    ],
    specifications: {
      material: "High-Tensile Ballistic Nylon Webbing + HDPE Stiffener Core",
      dimensions: "Width: 2.0 inches (50 mm) / Adjustable sizes S to 3XL",
      weight: "0.42 kg",
      hardware: "Triple-retention acetal polymer safety buckle",
      stitching: "Heavy-duty bonded nylon thread with 5-row longitudinal stitching",
      lining: "Full-length loop-velcro inner lining for anchor belt integration"
    },
    applications: [
      "Municipal and state police patrol officer daily duty carry",
      "Armed security guards and private facility protection details",
      "Corrections officers and courthouse bailiff personnel",
      "Tactical range instructors and competitive shooting matches"
    ],
    customizationOptions: [
      "Available widths: 1.75 inch (Rigger/Shooter) and 2.0 inch (Police Duty)",
      "Colors: Tactical Black, Coyote Brown, Olive Drab",
      "Custom laser-engraved buckles, woven brand labels, and barcode packaging",
      "Complete packaged duty kit sets with optional modular pouches"
    ],
    oemDetails: "Direct factory OEM supply. Custom sizing, packaging, and export fulfillment direct from Sialkot, Pakistan.",
    seoTitle: "Police Duty Belt Manufacturer | MHA Gen 2 Utility Belt | MHA Industry",
    metaDescription: "Factory direct police duty belt manufacturer. The MHA Gen 2 features reinforced ballistic webbing, polymer stiffener, triple-retention buckle, and OEM branding."
  },
  {
    id: "mha-police-duty-belt",
    name: "MHA Police Duty Pouch Belt",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "DUTY SYSTEM",
    shortDesc: "Complete law enforcement duty belt system including integrated pouch holders, handcuff sleeve, radio mount, and utility tool compartments.",
    fullDesc: "The MHA Police Duty Pouch Belt is a comprehensive turn-key equipment system designed for law enforcement agencies, municipal security departments, and private security contractors. Shipped as a fully coordinated system, the belt includes a reinforced duty outer belt, inner trouser belt, and dedicated modular pouches for handcuffs, duty radio, OC pepper spray, baton, flashlight, and dual pistol magazines.",
    primaryKeyword: "police duty belt system manufacturer",
    secondaryKeywords: [
      "complete tactical duty belt supplier",
      "law enforcement duty gear OEM",
      "police equipment pouch belt factory",
      "security duty belt manufacturer",
      "wholesale police tactical equipment"
    ],
    img: "/pp-33-nobg.webp",
    gallery: ["/pp-33.webp", "/pp-33.webp"],
    altText: "MHA Police Duty Pouch Belt complete tactical duty gear system by MHA Industry",
    material: "REINFORCED NYLON WEBBING",
    moq: "100 PCS",
    leadTime: "12 DAYS",
    features: [
      "Complete 7-piece tactical kit: duty belt, inner belt, handcuff case, radio holder, mag pouch, OC spray pouch, baton ring",
      "Anti-sag internal stiffener frame keeps all modular equipment rigid and accessible",
      "Hook-and-loop inner belt liner locks the duty outer belt securely in place",
      "Triple-retention shatterproof quick-release buckle prevents unauthorized release",
      "Heavy-duty brass snap closures with rust-resistant matte black coating",
      "Fully adjustable waist sizing from 30 inches to 48 inches"
    ],
    specifications: {
      material: "1000D Ballistic Nylon Webbing + Rigid Polymer Core",
      dimensions: "Width: 2.25 inches (Standard Police Spec)",
      weight: "0.85 kg (complete system)",
      hardware: "High-impact polymer buckle and reinforced steel snaps",
      stitching: "High-tensile nylon thread with box-stitch reinforcements",
      lining: "Full loop-lining across internal surface"
    },
    applications: [
      "New recruit law enforcement academy outfitting",
      "Municipal police department bulk equipment refresh",
      "Corporate security and private armed patrol companies",
      "Corrections officers and tactical transport teams"
    ],
    customizationOptions: [
      "Colorways: Matte Black, High-Gloss Basketweave look, Coyote Tan",
      "Pouch customization: add or remove specific tool sleeves based on departmental SOPs",
      "Custom agency branding, debossed logos, and private labeling",
      "Custom carton packaging with individual boxed units and barcodes"
    ],
    oemDetails: "Direct factory manufacturing with comprehensive tender fulfillment support. Certified sample units dispatched within 7 business days.",
    seoTitle: "Police Duty Belt System Manufacturer | Complete Kit | MHA Industry",
    metaDescription: "Factory direct police duty belt system manufacturer. Complete 7-piece modular nylon duty belt kit with pouches, triple-retention buckle, and OEM branding."
  },
  {
    id: "mha-full-body-riot-control-suit",
    name: "MHA Full Body Riot Control Suit",
    category: "SECURITY & RESCUE",
    tag: "RIOT CONTROL",
    shortDesc: "Comprehensive tactical body protection system for law enforcement featuring impact-resistant hard plates, trauma-dampening foam, and joint guards.",
    fullDesc: "The MHA Full Body Riot Control Suit is engineered for crowd management squads, corrections emergency response teams (CERT), and police civil unrest units. Offering head-to-toe protection against blunt force trauma, hurled projectiles, edged weapons, and chemical splashes, this suit incorporates high-impact polycarbonate outer plates backed by shock-absorbing EVA foam. Designed with articulating joint segments that allow operators to maintain rapid agility during crowd dispersal.",
    primaryKeyword: "riot control suit manufacturer",
    secondaryKeywords: [
      "police riot gear supplier",
      "tactical body protection suit OEM",
      "anti riot suit factory",
      "law enforcement riot protection manufacturer",
      "wholesale crowd control equipment"
    ],
    img: "/riot-suit-removebg-preview.webp",
    gallery: ["/riot-suit-removebg-preview.webp", "/riot-suit.webp"],
    altText: "MHA Full Body Riot Control Suit police tactical riot protection gear by MHA Industry",
    material: "HIGH-IMPACT POLYCARBONATE / EVA FOAM",
    moq: "10 PCS",
    leadTime: "15 DAYS",
    features: [
      "Complete modular armor set: chest/back protector, shoulder/arm guards, groin guard, thigh/shin guards",
      "High-impact polycarbonate outer shell resistant to blunt strikes, bricks, and metal rods",
      "Trauma-dampening high-density EVA foam padding absorbs and distributes impact energy",
      "Articulated elbow and knee joint guards provide full 180-degree limb mobility",
      "Flame-retardant and chemical-resistant outer fabric treatments",
      "Adjustable multi-strap Velcro closure system fitting various operator body sizes"
    ],
    specifications: {
      material: "Molded Polycarbonate Plates + 10mm High-Density EVA Foam + Oxford Fabric",
      weight: "6.80 kg (Complete Suit)",
      impactResistance: "Tested to withstand up to 120 Joules blunt kinetic energy impact",
      hardware: "Heavy-duty nylon straps and military-grade hook-and-loop fasteners",
      stitching: "Industrial multi-needle stitching with reinforced strap anchors",
      lining: "Breathable moisture-wicking mesh interior lining"
    },
    applications: [
      "Municipal and state police civil disturbance and riot suppression",
      "Corrections facility high-threat disturbance and cell extraction",
      "High-security embassy and border crossing defense",
      "Airport and railway crowd management squads"
    ],
    customizationOptions: [
      "Available in Tactical Black, Midnight Navy, Olive Drab",
      "Custom agency identification hook-and-loop placards front and rear",
      "Includes heavy-duty zippered gear duffel bag for complete suit storage",
      "OEM private-label branding, custom stenciling, and export packaging"
    ],
    oemDetails: "Direct factory OEM manufacturing. Supported with international ballistic and impact testing documentation for tender submissions.",
    seoTitle: "Riot Control Suit Manufacturer | Police Riot Gear | MHA Industry",
    metaDescription: "Factory direct riot control suit manufacturer. High-impact polycarbonate plates, EVA trauma padding, articulating joint guards, and custom OEM branding."
  },
  {
    id: "mha-shemagh",
    name: "MHA SHEMAGH",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "FIELD ACCESSORY",
    shortDesc: "Traditional operator desert shemagh in classic tactical weave for climate control, sand and dust protection, and concealment.",
    fullDesc: "The MHA Shemagh is a tactical field accessory utilized by special operations forces, reconnaissance operators, and military personnel operating in arid, desert, and alpine environments. Woven from 100% premium breathable cotton, this versatile scarf protects the face and neck from blowing sand, sun radiation, and freezing desert winds, while functioning as an emergency arm sling, head wrap, or gear concealment cover.",
    primaryKeyword: "tactical shemagh manufacturer",
    secondaryKeywords: [
      "military shemagh scarf supplier",
      "cotton desert shemagh OEM",
      "tactical scarf factory Pakistan",
      "operator shemagh wholesale",
      "military headwear and accessories manufacturer"
    ],
    img: "/pp-23-nobg.webp",
    gallery: ["/pp-23.webp", "/pp-23.webp"],
    altText: "MHA Shemagh traditional tactical desert operator scarf by MHA Industry",
    material: "100% PREMIUM COTTON WEAVE",
    moq: "200 PCS",
    leadTime: "10 DAYS",
    features: [
      "Woven from 100% premium breathable cotton yarn for maximum thermal regulation",
      "Classic tactical jacquard weave pattern offering effective facial concealment",
      "Protects face, neck, and eyes from blowing sand, dust storms, sun, and frost",
      "Multifunctional utility: headwrap, face veil, neck gaiter, arm sling, or tourniquet wrap",
      "Knotted perimeter tassels prevent fraying and unraveling during washing",
      "Lightweight, compact, and rapidly dries after wet or humid field use"
    ],
    specifications: {
      material: "100% High-Grade Combed Cotton",
      dimensions: "43 x 43 inches (110 x 110 cm)",
      weight: "0.18 kg",
      weave: "Traditional Jacquard Tactical Cross-Weave",
      careInstructions: "Hand wash or gentle machine cycle in cold water, air dry"
    },
    applications: [
      "Military desert combat deployments and special forces reconnaissance",
      "Contractor security details in Middle East and African operational zones",
      "Tactical survival, bushcraft, and outdoor adventure training",
      "Commercial tactical lifestyle brand retail merchandise"
    ],
    customizationOptions: [
      "Color combinations: Black/Tan, Black/Olive, Black/White, Red/White, Tan/Coyote, All Black",
      "Custom woven agency or brand logos into the fabric border",
      "Custom private label hangtags, branded bands, and polybagging",
      "Bulk export carton packaging for wholesale importers"
    ],
    oemDetails: "Direct factory textile manufacturing in Pakistan. Exceptional high-volume production output with rapid air and ocean shipping.",
    seoTitle: "Tactical Shemagh Manufacturer | Cotton Desert Scarf | MHA Industry",
    metaDescription: "Factory direct tactical shemagh manufacturer. 100% premium combed cotton, traditional desert jacquard weave, and custom OEM branding."
  },
  {
    id: "mha-camouflage-net-scrim-woodland",
    name: "MHA Camouflage Net Scrim – Woodland",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "CONCEALMENT",
    shortDesc: "Woodland camouflage scrim net scarf designed for tactical concealment and climate protection in forested operational environments.",
    fullDesc: "The MHA Camouflage Net Scrim – Woodland is engineered for military snipers, forward observers, and reconnaissance teams requiring superior 3D concealment in temperate and forested operational theaters. Fabricated from a high-durability poly-cotton mesh blended with natural jute fibers, this lightweight scrim net drapes effortlessly over helmets, optic scopes, and weapon systems to break up unnatural human silhouettes.",
    primaryKeyword: "camouflage scrim net manufacturer",
    secondaryKeywords: [
      "military sniper veil supplier",
      "woodland camouflage net OEM",
      "tactical scrim scarf factory",
      "tactical concealment gear Pakistan",
      "wholesale military camouflage netting"
    ],
    img: "/pp-26-nobg.webp",
    gallery: ["/pp-26.webp", "/pp-26.webp"],
    altText: "MHA Camouflage Net Scrim Woodland tactical concealment net by MHA Industry",
    material: "POLY-COTTON MESH / JUTE BLEND",
    moq: "200 PCS",
    leadTime: "10 DAYS",
    features: [
      "Woodland multi-tonal camouflage pattern engineered for temperate foliage",
      "Breathable poly-cotton mesh base allows clear sightlines through the fabric",
      "Drapes easily over ballistic helmets, rifles, optics, and observation posts",
      "Can be woven with natural local vegetation and foliage for customized 3D ghillie effect",
      "Lightweight, quiet, and easily folds into a cargo pocket when not deployed",
      "Double-stitched perimeter hem preventing unraveling during heavy field use"
    ],
    specifications: {
      material: "65% Polyester / 35% Cotton Mesh with Natural Jute Blend",
      dimensions: "75 x 35 inches (190 x 90 cm)",
      weight: "0.22 kg",
      finish: "Anti-glare matte finish, non-reflective in sunlight",
      meshSize: "Micro-perforated breathable concealment grid"
    },
    applications: [
      "Military sniper concealment and hide-site construction",
      "Reconnaissance scout camouflage and optical signature reduction",
      "Tactical observation posts and wildlife observation",
      "Combat helmet drape and individual field veil"
    ],
    customizationOptions: [
      "Colorways: Woodland Green, Desert Tan, Arid Coyote, Snow Camo, Multi-Terrain",
      "Custom dimensions and mesh hole densities",
      "Private label packaging, custom printed paper bands, and barcodes",
      "Bulk export carton shipments direct to global distributors"
    ],
    oemDetails: "Direct factory OEM supply. High-volume textile production with consistent dye-lot matching across bulk orders.",
    seoTitle: "Camouflage Scrim Net Manufacturer | Woodland Sniper Veil | MHA Industry",
    metaDescription: "Factory direct camouflage scrim net manufacturer. The MHA Woodland Scrim provides poly-cotton mesh concealment, sniper veil drape, and OEM customization."
  },
  {
    id: "mha-camouflage-net-scrim-sniper",
    name: "MHA Camouflage Net Scrim – Sniper Veil",
    category: "ACCESSORIES & EQUIPMENT",
    tag: "SNIPER VEIL",
    shortDesc: "Woodland camo sniper concealment veil designed to drape over helmets and optics for maximum stealth and silhouette disruption.",
    fullDesc: "The MHA Camouflage Net Scrim Sniper Veil is built for designated marksmen, special operations reconnaissance scouts, and tactical hunters who demand total visual concealment. Woven from breathable cotton mesh and reinforced scrim netting, this veil disrupts the distinct outline of human shoulders, headwear, and weapon profiles while allowing clear outward vision through the micro-perforated matrix.",
    primaryKeyword: "sniper veil manufacturer",
    secondaryKeywords: [
      "tactical camouflage scarf supplier",
      "military sniper concealment veil OEM",
      "ghillie camouflage mesh factory",
      "tactical gear manufacturer Pakistan",
      "wholesale military sniper gear"
    ],
    img: "/pp-28-nobg.webp",
    gallery: ["/pp-28.webp", "/pp-28.webp"],
    altText: "MHA Camouflage Net Scrim Sniper Veil tactical stealth drape manufactured by MHA Industry",
    material: "BREATHABLE COTTON MESH / SCRIM NETTING",
    moq: "200 PCS",
    leadTime: "10 DAYS",
    features: [
      "Full helmet, upper body, and long-gun drape configuration for complete silhouette breakup",
      "Natural fiber jute scrim integrated into open-weave mesh for realistic 3D foliage look",
      "Ultra-lightweight packable design compresses into standard utility pouches",
      "Permits full 360-degree outward vision while obscuring facial features from outside observers",
      "Breathable construction prevents moisture buildup and fogging on rifle optics and goggles",
      "Reinforced outer border hem prevents snagging on briars and barbed wire"
    ],
    specifications: {
      material: "100% Breathable Cotton Mesh with Scrim Reinforcements",
      dimensions: "72 x 36 inches (180 x 90 cm)",
      weight: "0.20 kg",
      finish: "Non-glare, anti-sheen matte coloration",
      maintenance: "Hand wash in cold water, air dry"
    },
    applications: [
      "Sniper and designated marksman hide-site concealment",
      "Forward air controller (FAC) and scout tactical concealment",
      "Special forces observation and counter-surveillance operations",
      "Tactical photography and wildlife observation camouflage"
    ],
    customizationOptions: [
      "Colorways: Woodland Camo, Desert Sand, All-Black Night Ops, Arctic White",
      "Custom mesh densities and size cuts",
      "Private label branding, branded packaging bands, and barcodes",
      "Bulk export carton packaging for tactical gear importers"
    ],
    oemDetails: "Direct factory manufacturing from Sialkot, Pakistan. Fast worldwide courier samples and ocean container shipment capacity.",
    seoTitle: "Sniper Veil Manufacturer | Tactical Scrim Concealment | MHA Industry",
    metaDescription: "Factory direct sniper veil manufacturer. The MHA Sniper Veil provides breathable cotton mesh, silhouette disruption, and custom OEM manufacturing."
  }
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'ALL PRODUCTS') return PRODUCTS;
  return PRODUCTS.filter(p => p.category === category);
}

export function getRelatedProducts(currentId: string, category: string, limit: number = 3): Product[] {
  const inSameCategory = PRODUCTS.filter(p => p.id !== currentId && p.category === category);
  if (inSameCategory.length >= limit) {
    return inSameCategory.slice(0, limit);
  }
  const others = PRODUCTS.filter(p => p.id !== currentId && p.category !== category);
  return [...inSameCategory, ...others].slice(0, limit);
}

export const CATEGORIES = [
  'ALL PRODUCTS',
  'PLATE CARRIERS',
  'TACTICAL VESTS',
  'COMBAT CARRIERS',
  'BAGS & POUCHES',
  'ACCESSORIES & EQUIPMENT',
  'SECURITY & RESCUE'
] as const;
