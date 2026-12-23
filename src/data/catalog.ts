export type SealCategory =
  | 'All Seals'
  | 'Plastic & Strip'
  | 'Bolt & Container'
  | 'Cable & Wire'
  | 'Drum & Meter'
  | 'RFID E-Seals';

export type IndustryVertical =
  | 'All Industries'
  | 'Pharma API-Bulk-Drugs'
  | 'Milk / Dairy Industries & Food ingredients'
  | 'Petro Chemicals / Solvent Chemicals / Liquids'
  | 'Edible Oil & Solvent'
  | 'Protein & Grocery'
  | 'Logistics / Transports'
  | 'Warehouse / Supply Chain'
  | 'Cash Management & Retail'
  | 'E-commerce'
  | 'Courier & Post'
  | 'Fire Extinguishers'
  | 'Lubricants & Grease'
  | 'Energy / Water & Gas Meter'
  | 'Airlines & Cargos'
  | 'Coal & Minerals'
  | 'RFID';

export type SchematicType =
  | 'd-type'
  | 'jumbo-seal'
  | 'jumbo-mini'
  | 'big-flap'
  | 'big-flap-strip'
  | 'double-lock-strip'
  | 'fibre-drum'
  | 'coated-coil'
  | 'tp4-lock'
  | 'aluminium-cap'
  | 'aluminium-cap-70'
  | 'aluminium-cap-emboss'
  | 'bar-lock'
  | 'hand-press-d2'
  | 'hand-press-d2-wire'
  | 'hand-press-d2-hd'
  | 'container-bolt'
  | 'cap-metal'
  | 'cap-plastic'
  | 'ab4-lock'
  | 'ab4-gi-wire'
  | 'rope-wire'
  | 'rope-h-type'
  | 'ball-wire'
  | 'wire-e-type'
  | 'rfid-cable'
  | 'rfid-cable-long'
  | 'rfid-strip'
  | 'f22-strip'
  | 'ball-lock'
  | 'pad-lock'
  | 'pad-lock-steel'
  | 'roto-seal';

export interface SealProduct {
  id: string;
  code: string;
  name: string;
  category: Exclude<SealCategory, 'All Seals'>;
  industries: Exclude<IndustryVertical, 'All Industries'>[];
  featured?: boolean;
  summary: string;
  standard: string;
  tensileStrength: string;
  material: string;
  dimensions: string;
  serialization: string;
  applications: string[];
  colors: string[];
  image?: string;
  schematicType?: SchematicType;
}

export const HERO_IMAGE = '/src/assets/images/hero_security_seals_1796469890248.jpg';
export const FACILITY_IMAGE = '/src/assets/images/facility_pardi_plant_1796469891727.jpg';

export const SEAL_CATEGORIES: SealCategory[] = [
  'All Seals',
  'Plastic & Strip',
  'Bolt & Container',
  'Cable & Wire',
  'Drum & Meter',
  'RFID E-Seals',
];

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  'All Industries',
  'Pharma API-Bulk-Drugs',
  'Milk / Dairy Industries & Food ingredients',
  'Petro Chemicals / Solvent Chemicals / Liquids',
  'Edible Oil & Solvent',
  'Protein & Grocery',
  'Logistics / Transports',
  'Warehouse / Supply Chain',
  'Cash Management & Retail',
  'E-commerce',
  'Courier & Post',
  'Fire Extinguishers',
  'Lubricants & Grease',
  'Energy / Water & Gas Meter',
  'Airlines & Cargos',
  'Coal & Minerals',
  'RFID',
];

export const FEATURED_INDUSTRY_TABS: IndustryVertical[] = [
  'All Industries',
  'Pharma API-Bulk-Drugs',
  'Milk / Dairy Industries & Food ingredients',
  'Petro Chemicals / Solvent Chemicals / Liquids',
  'Logistics / Transports',
  'Courier & Post',
  'RFID',
];

export const SEAL_PRODUCTS: SealProduct[] = [
  {
    id: 'plastic-container-bolts',
    code: 'ENP-PB-01',
    name: 'Plastic Container Bolts',
    category: 'Bolt & Container',
    industries: [
      'Pharma API-Bulk-Drugs',
      'Logistics / Transports',
      'Warehouse / Supply Chain',
      'Courier & Post',
      'Airlines & Cargos',
    ],
    featured: true,
    summary:
      'ABS-encapsulated hardened carbon steel bolt seal with anti-spin locking bush, safeguarding export API shipments, air cargo containers, and warehouse doors.',
    standard: 'ISO 17712:2013 Clauses 4, 5 & 6',
    tensileStrength: '> 18.0 kN',
    material: 'Hardened Carbon Steel + High-Impact ABS',
    dimensions: 'Pin Ø 8.0 mm · Length 84.0 mm',
    serialization: 'Matched Laser Serial & Code 128 Barcode on Pin & Bush',
    applications: ['Pharma API Exports', 'Air Cargo ULDs', 'Warehouse Trailers'],
    colors: ['Cobalt Blue', 'Signal Amber', 'Slate Gray', 'Crimson Red'],
    image: '/src/assets/images/product_bolt_seal_1796469890927.jpg',
  },
  {
    id: 'container-bolt-seals',
    code: 'ENP-CB-02',
    name: 'Container Bolt Seals',
    category: 'Bolt & Container',
    industries: [
      'Milk / Dairy Industries & Food ingredients',
      'Logistics / Transports',
      'Warehouse / Supply Chain',
      'E-commerce',
      'Courier & Post',
      'Airlines & Cargos',
    ],
    summary:
      'Heavy-duty ISO high-security bolt lock engineered for insulated milk tankers, e-commerce linehaul trailers, air freight containers, and export cargo.',
    standard: 'ISO 17712 High-Security Grade',
    tensileStrength: '> 18.5 kN',
    material: 'Hardened Steel Pin + UV-Stabilized Polymer Body',
    dimensions: 'Pin Ø 8.2 mm · Length 86.0 mm',
    serialization: 'Laser-Engraved Dual Serial & Barcode on Pin & Barrel',
    applications: ['Insulated Milk Tankers', 'E-Commerce Linehaul', 'Export Cargo Containers'],
    colors: ['Cobalt Blue', 'Signal Yellow', 'White'],
    image: '/src/assets/images/seal_container_bolt_1797842142452.jpg',
    schematicType: 'container-bolt',
  },
  {
    id: 'rfid-eseal-uhf',
    code: 'ENP-RF-865',
    name: 'RFID Container Bolt Seals',
    category: 'RFID E-Seals',
    industries: [
      'Logistics / Transports',
      'Warehouse / Supply Chain',
      'Courier & Post',
      'Airlines & Cargos',
      'RFID',
    ],
    featured: true,
    summary:
      'Passive UHF transponder sealed inside polycarbonate bolt housing for rapid port gate scanning, warehouse dock readers, and automated customs self-sealing.',
    standard: 'ISO 18000-6 Class 1 Gen2 · ISO 17712',
    tensileStrength: '> 15.0 kN',
    material: 'Ultrasonically Welded Polycarbonate + Steel Bolt',
    dimensions: '865–867 MHz · Read Range up to 6.0 m',
    serialization: 'Locked EPC/TID Chip + Laser QR & Serial Number',
    applications: ['ICD & Port Customs', 'Automated Warehouses', 'Air Cargo Gateways'],
    colors: ['Slate Charcoal', 'Signal Yellow'],
    image: '/src/assets/images/product_rfid_eseal_1796469889628.jpg',
  },
  {
    id: 'rope-wire-cable-c',
    code: 'ENP-RC-25',
    name: 'Rope Wire-Cable Seals C type',
    category: 'Cable & Wire',
    industries: [
      'Pharma API-Bulk-Drugs',
      'Milk / Dairy Industries & Food ingredients',
      'Logistics / Transports',
      'Warehouse / Supply Chain',
      'E-commerce',
      'Courier & Post',
      'Airlines & Cargos',
      'Coal & Minerals',
    ],
    summary:
      'One-way anodized aluminum C-type lock body with non-preformed galvanized wire rope that immediately frays when cut to prevent re-insertion.',
    standard: 'ISO 17712 Compliant',
    tensileStrength: '6.5 kN – 14.5 kN',
    material: 'Anodized Aluminum Alloy + Braided Steel Wire',
    dimensions: 'Cable Ø 2.5 / 3.5 / 5.0 mm · Length 300 mm+',
    serialization: 'Deep Fiber-Laser Alphanumeric & Logo Engraving',
    applications: ['Milk & Chemical Tankers', 'Coal & Mineral Wagons', 'Airlines & Courier Vans'],
    colors: ['Steel Blue', 'Charcoal Black', 'Silver'],
    image: '/src/assets/images/product_cable_seal_1796469890055.jpg',
  },
  {
    id: 'rope-wire-standard',
    code: 'ENP-RW-20',
    name: 'Rope Wire',
    category: 'Cable & Wire',
    industries: [
      'Petro Chemicals / Solvent Chemicals / Liquids',
      'Edible Oil & Solvent',
    ],
    summary:
      'Versatile galvanized steel rope wire security seal engineered for solvent barrels, edible oil tanker valves, and bulk chemical manifold ports.',
    standard: 'Tamper-Evident Wire Lock Spec',
    tensileStrength: '5.5 kN',
    material: 'Die-Cast Alloy Body + Braided Galvanized Steel Wire',
    dimensions: 'Wire Ø 2.0 mm · Standard Length 300 mm',
    serialization: 'Laser-Engraved Sequential Serial & Buyer Code',
    applications: ['Solvent Drum Valves', 'Edible Oil Tankers', 'Chemical Storage Ports'],
    colors: ['Natural Alloy', 'Steel Blue', 'Charcoal'],
    image: '/src/assets/images/seal_rope_wire_std_1797842141313.jpg',
    schematicType: 'rope-wire',
  },
  {
    id: 'rope-wire-h-type',
    code: 'ENP-RH-30',
    name: 'Rope Wire, H type',
    category: 'Cable & Wire',
    industries: ['Edible Oil & Solvent', 'RFID'],
    summary:
      'Hexagonal H-profile anodized aluminum lock head paired with high-tensile galvanized steel wire rope for heavy-duty tankers, solvent valves, and tracked consignments.',
    standard: 'Heavy Tanker & Valve Spec',
    tensileStrength: '9.5 kN',
    material: 'Hex Anodized Aluminum + Braided Galvanized Steel Wire',
    dimensions: 'Cable Ø 3.0 mm · Standard Length 350 mm',
    serialization: 'Deep Fiber-Laser Serial & Company Prefix',
    applications: ['Edible Oil Road Tankers', 'Solvent Manifold Valves', 'ISO Tank Containers'],
    colors: ['Signal Amber', 'Steel Blue', 'Charcoal'],
    image: '/src/assets/images/seal_rope_wire_h_1797842143328.jpg',
    schematicType: 'rope-h-type',
  },
  {
    id: 'strip-seal-p',
    code: 'ENP-SP-32',
    name: 'Strip Seal P type',
    category: 'Plastic & Strip',
    industries: [
      'Pharma API-Bulk-Drugs',
      'Cash Management & Retail',
      'E-commerce',
      'Courier & Post',
      'Fire Extinguishers',
      'Airlines & Cargos',
    ],
    summary:
      'Smooth-tail pull-tight polypropylene strip seal with stainless steel spring insert locking mechanism for pharma cartons, fire extinguishers, and courier sacks.',
    standard: 'Tamper-Evident Clean Grade',
    tensileStrength: '240 N',
    material: 'Virgin Polypropylene Copolymer + SS Spring Insert',
    dimensions: 'Usable Length 250 mm · Strap Ø 2.4 mm',
    serialization: 'Laser-Etched Serial, Code 128 Barcode & Buyer Monogram',
    applications: ['API Cartons & Totes', 'Fire Extinguisher Pins', 'Courier & Airline Bags'],
    colors: ['Deep Navy', 'Safety Yellow', 'Slate Gray', 'Forest Green'],
    image: '/src/assets/images/product_plastic_strip_seal_1796469890841.jpg',
  },
  {
    id: 'd-type-seals',
    code: 'ENP-DT-11',
    name: 'D type Seals',
    category: 'Plastic & Strip',
    industries: [
      'Pharma API-Bulk-Drugs',
      'Cash Management & Retail',
      'E-commerce',
      'Courier & Post',
      'Airlines & Cargos',
    ],
    summary:
      'Compact D-profile pull-tight security seal engineered for narrow eyelets on bulk drug poly-liners, e-commerce return pouches, and airline trolleys.',
    standard: 'Pharma & Transit Tamper-Evident',
    tensileStrength: '210 N',
    material: 'Virgin Polypropylene / Nylon + Acetal Lock Insert',
    dimensions: 'Total Length 220 mm · Tail Width 2.0 mm',
    serialization: 'Sequential 7-Digit Laser Numbering & Custom Logo',
    applications: ['Bulk Drug Poly-Liners', 'E-Commerce Pouches', 'Airline Trolleys'],
    colors: ['Cobalt Blue', 'Signal Yellow', 'White', 'Crimson Red'],
    image: '/src/assets/images/seal_d_type_1797842143518.jpg',
    schematicType: 'd-type',
  },
  {
    id: 'jumbo-seal',
    code: 'ENP-JB-40',
    name: 'JUMBO SEAL',
    category: 'Plastic & Strip',
    industries: [
      'Pharma API-Bulk-Drugs',
      'Milk / Dairy Industries & Food ingredients',
      'Protein & Grocery',
      'Logistics / Transports',
      'Warehouse / Supply Chain',
      'Cash Management & Retail',
      'E-commerce',
      'Courier & Post',
      'Airlines & Cargos',
      'Coal & Minerals',
    ],
    summary:
      'Heavy-duty wide-strap high-strength pull-tight seal designed for dairy cold-chain hatches, coal/mineral bulk sacks, e-commerce cages, and fleet doors.',
    standard: 'Heavy-Duty Pull-Tight Spec',
    tensileStrength: '480 N',
    material: 'Reinforced Polypropylene + Stainless Steel Jaw',
    dimensions: 'Total Length 420 mm · Strap Width 7.0 mm',
    serialization: 'Large-Format Laser Barcode, QR & Lot Serial',
    applications: ['Coal & Mineral Sacks', 'Milk Vans & Fleet Doors', 'Warehouse Roll Cages'],
    colors: ['Signal Yellow', 'Cobalt Blue', 'Orange', 'White'],
    image: '/src/assets/images/seal_jumbo_1797842143671.jpg',
    schematicType: 'jumbo-seal',
  },
  {
    id: 'jumbo-seal-mini',
    code: 'ENP-JBM-28',
    name: 'Jumbo Seal, Mini',
    category: 'Plastic & Strip',
    industries: ['Coal & Minerals'],
    summary:
      'Compact heavy-strength Mini Jumbo pull-tight strap engineered for tight-grommet mineral sample bags, ore pouches, and coal transport tarpaulins.',
    standard: 'Heavy-Strength Compact Strap',
    tensileStrength: '360 N',
    material: 'Reinforced Virgin Polypropylene + SS Locking Jaw',
    dimensions: 'Total Length 280 mm · Strap Width 5.0 mm',
    serialization: 'Laser-Etched Sample Lot Code & Sequential Serial',
    applications: ['Coal Sample Bags', 'Mineral Ore Sacks', 'Tarpaulin Grommets'],
    colors: ['Signal Yellow', 'Cobalt Blue', 'Crimson Red'],
    image: '/src/assets/images/seal_jumbo_mini_1797842144080.jpg',
    schematicType: 'jumbo-mini',
  },
  {
    id: 'big-flap-seals',
    code: 'ENP-BF-55',
    name: 'Big Flap Seals',
    category: 'Plastic & Strip',
    industries: ['Pharma API-Bulk-Drugs', 'E-commerce', 'Courier & Post'],
    summary:
      'Oversized printable identification flag providing space for high-density pharma batch barcodes, courier routing QR codes, and QA inspection stamps.',
    standard: 'GMP & Courier Traceability Compatible',
    tensileStrength: '310 N',
    material: 'Virgin Polypropylene + Ultrasonic Cap Lock',
    dimensions: 'Flap 55 × 26 mm · Usable Length 300 mm',
    serialization: 'Dual-Line Batch Code, Barcode 128 & Logo Engraving',
    applications: ['API Quarantine Lots', 'E-Commerce Master Bags', 'Courier Sacks'],
    colors: ['White', 'Signal Yellow', 'Cobalt Blue', 'Green'],
    image: '/src/assets/images/seal_big_flap_1797842143280.jpg',
    schematicType: 'big-flap',
  },
  {
    id: 'big-flap-seals-long',
    code: 'ENP-BF-65',
    name: 'Big Flap Seals (Long Tail Courier)',
    category: 'Plastic & Strip',
    industries: ['Courier & Post'],
    summary:
      'Extended-strap Big Flap identification seal providing extra loop length for bulky courier mail sacks and postal dispatch totes.',
    standard: 'Extended Courier & Postal Spec',
    tensileStrength: '320 N',
    material: 'Virgin Polypropylene + Ultrasonic Cap Lock',
    dimensions: 'Flap 55 × 26 mm · Usable Length 380 mm',
    serialization: 'Dual-Line Hub Routing Barcode & Sequential Serial',
    applications: ['Bulky Courier Sacks', 'Registered Postal Bags', 'Hub Sorting Totes'],
    colors: ['Signal Yellow', 'White', 'Cobalt Blue'],
    image: '/src/assets/images/seal_big_flap_long_1797842182621.jpg',
    schematicType: 'big-flap',
  },
  {
    id: 'big-flap-strip-seal',
    code: 'ENP-BFS-56',
    name: 'Big Flap Strip Seal',
    category: 'Plastic & Strip',
    industries: [
      'Warehouse / Supply Chain',
      'Cash Management & Retail',
      'E-commerce',
      'Courier & Post',
      'Airlines & Cargos',
    ],
    summary:
      'Extended pull-tight strip seal paired with an oversized barcode flag for effortless handheld scanning across warehouse bins, retail totes, and air cargo.',
    standard: 'High-Visibility Scan Flag Spec',
    tensileStrength: '330 N',
    material: 'Virgin Polypropylene + Stainless Steel Spring Insert',
    dimensions: 'Flap 60 × 28 mm · Usable Length 340 mm',
    serialization: 'High-Contrast Laser Barcode, QR & Hub Prefix',
    applications: ['Warehouse Pallet Cages', 'Air Cargo Baggage', 'Retail & Cash Totes'],
    colors: ['Signal Yellow', 'White', 'Cobalt Blue'],
    image: '/src/assets/images/seal_big_flap_strip_1797842182666.jpg',
    schematicType: 'big-flap-strip',
  },
  {
    id: 'double-lock-plastic-strip',
    code: 'ENP-DLP-02',
    name: 'Double Lock Plastic Strip Seals',
    category: 'Plastic & Strip',
    industries: ['Courier & Post'],
    summary:
      'Dual-chamber independent locking insert inside a pull-tight polypropylene strap providing double mechanical resistance on high-value courier mailbags.',
    standard: 'Postal & Courier Dual-Lock Spec',
    tensileStrength: '390 N',
    material: 'Virgin Copolymer PP + Dual Stainless Steel Inserts',
    dimensions: 'Total Length 320 mm · Strap Width 4.2 mm',
    serialization: 'Laser Barcode 128 & Tamper-Evident Serial',
    applications: ['High-Value Courier Pouches', 'Registered Mail Bags', 'Bank Dispatch Sacks'],
    colors: ['Cobalt Blue', 'Signal Yellow', 'Crimson Red'],
    image: '/src/assets/images/seal_double_lock_strip_1797842183522.jpg',
    schematicType: 'double-lock-strip',
  },
  {
    id: 'f22-strip-seals',
    code: 'ENP-F22-1',
    name: 'F22 Strip Seals',
    category: 'Plastic & Strip',
    industries: [
      'Protein & Grocery',
      'Cash Management & Retail',
      'Courier & Post',
      'Fire Extinguishers',
      'Airlines & Cargos',
    ],
    summary:
      'High-flexibility F22 pull-tight strip seal tailored for fire extinguisher safety pins, grocery totes, airline catering carts, and courier bags.',
    standard: 'Multi-Sector Strip Seal Grade',
    tensileStrength: '260 N',
    material: 'Virgin Copolymer Polypropylene + Spring Lock',
    dimensions: 'Usable Length 240 mm · Strap Width 3.8 mm',
    serialization: 'Thermal / Laser Serial & Inspection Date Code',
    applications: ['Fire Extinguisher Valves', 'Grocery & Protein Bins', 'Airline Catering Carts'],
    colors: ['Cobalt Blue', 'Signal Yellow', 'Crimson Red', 'Forest Green'],
    image: '/src/assets/images/seal_f22_strip_1797842183730.jpg',
    schematicType: 'f22-strip',
  },
  {
    id: 'rfid-strip-seals',
    code: 'ENP-RF-S2',
    name: 'RFID Strip Seals',
    category: 'RFID E-Seals',
    industries: ['RFID'],
    summary:
      'Passive UHF 865–867 MHz transponder embedded inside a pull-tight polymer strip seal for contactless inventory auditing of totes, sacks, and cages.',
    standard: 'ISO 18000-6 Class 1 Gen2',
    tensileStrength: '310 N',
    material: 'Encapsulated Polypropylene + UHF RFID Inlay + SS Jaw',
    dimensions: '865–867 MHz · Strap Length 320 mm',
    serialization: 'Locked EPC/TID Chip + Laser Barcode & QR',
    applications: ['RFID Warehouse Totes', 'Automated Baggage Handling', 'Asset Tracking Sacks'],
    colors: ['Signal Yellow', 'Slate Gray', 'Cobalt Blue'],
    image: '/src/assets/images/seal_rfid_strip_1797842185479.jpg',
    schematicType: 'rfid-strip',
  },
  {
    id: 'fibre-drum-fb-seals',
    code: 'ENP-FB-18',
    name: 'Fibre Drum (FB) Seals',
    category: 'Drum & Meter',
    industries: ['Pharma API-Bulk-Drugs', 'Protein & Grocery'],
    summary:
      'Contoured locking closure tailored specifically for fibreboard drum lever-lock rings protecting bulk pharmaceuticals, proteins, and dry ingredients.',
    standard: 'Fibre Drum Lever-Lock Spec',
    tensileStrength: '380 N',
    material: 'High-Impact HDPE / Polypropylene Copolymer',
    dimensions: 'Shackle Clearance 9.0 mm · Body 36 × 18 mm',
    serialization: 'Embossed / Laser Lot Serial & Manufacturer Mark',
    applications: ['Fibreboard API Drums', 'Protein Powder Kegs', 'Dry Ingredient Barrels'],
    colors: ['Cobalt Blue', 'Signal Red', 'Yellow', 'White'],
    image: '/src/assets/images/seal_fibre_drum_fb_1797842185071.jpg',
    schematicType: 'fibre-drum',
  },
  {
    id: 'coated-coil-steel-lock',
    code: 'ENP-CC-22',
    name: 'Coated Coil with Steel Lock',
    category: 'Cable & Wire',
    industries: ['Pharma API-Bulk-Drugs', 'Protein & Grocery'],
    summary:
      'Flexible polymer-coated multi-strand steel coil combined with a positive-locking steel clasp for sealing bulk drug drums, protein sacks, and valves.',
    standard: 'Chemical & Solvent Resistant',
    tensileStrength: '1.8 kN',
    material: 'PVC/Nylon Coated Steel Coil + Galvanized Lock Head',
    dimensions: 'Coil Ø 1.8 mm · Variable Lengths 200–500 mm',
    serialization: 'Laser-Etched Serial Code on Steel Lock Housing',
    applications: ['Bulk Drug & API Drums', 'Protein & Grocery Bags', 'Chemical Canisters'],
    colors: ['Cobalt Coating', 'Clear Coating', 'Yellow Coating'],
    image: '/src/assets/images/seal_coated_coil_1797842184209.jpg',
    schematicType: 'coated-coil',
  },
  {
    id: 'transparent-tp4-lock',
    code: 'ENP-TP-04',
    name: 'Transparent TP4 Lock (TP 4 Lock)',
    category: 'Drum & Meter',
    industries: [
      'Pharma API-Bulk-Drugs',
      'Milk / Dairy Industries & Food ingredients',
      'Petro Chemicals / Solvent Chemicals / Liquids',
      'Edible Oil & Solvent',
      'RFID',
    ],
    summary:
      'Clear polycarbonate TP 4 padlock housing exposing the internal locking jaw so dairy, solvent, pharma, and utility inspectors verify zero tampering.',
    standard: 'Food-Contact & Visual Audit Grade',
    tensileStrength: '260 N',
    material: 'Optical Clear Polycarbonate + SS 304 Wire Hasp',
    dimensions: 'Housing 26 × 22 mm · Wire Ø 0.9 mm',
    serialization: 'Laser Serial & Barcode on Inner Color Insert',
    applications: ['Milk Can & Dairy Valves', 'Solvent & Oil Tanker Ports', 'Pharma & RFID Kits'],
    colors: ['Clear / Cobalt Insert', 'Clear / Yellow Insert', 'Clear / Red Insert'],
    image: '/src/assets/images/seal_tp4_lock_1797842227101.jpg',
    schematicType: 'tp4-lock',
  },
  {
    id: 'hand-press-d2-seals',
    code: 'ENP-HP-D2',
    name: 'Hand Press D2 Seals',
    category: 'Drum & Meter',
    industries: [
      'Milk / Dairy Industries & Food ingredients',
      'Petro Chemicals / Solvent Chemicals / Liquids',
      'Edible Oil & Solvent',
      'Protein & Grocery',
      'Lubricants & Grease',
      'Energy / Water & Gas Meter',
      'Coal & Minerals',
    ],
    summary:
      'Tool-free manual press-fit D2 security seal for milk cans, lubricant drums, utility meters, edible oil tins, and coal sample bags—locking permanently by hand.',
    standard: 'Multi-Utility Tamper-Evident Snap Lock',
    tensileStrength: '220 N',
    material: 'Food & UV-Grade Virgin Polypropylene + Internal Dual Anchor',
    dimensions: 'Body 22 × 16 mm · Fits Wire / Cord Ø 1.2 mm',
    serialization: 'Laser-Etched Route Code, Meter ID & Serial Number',
    applications: ['Milk Cans & Lubricant Pails', 'Power/Water Meters', 'Coal & Protein Sacks'],
    colors: ['Signal Yellow', 'Cobalt Blue', 'White', 'Crimson Red'],
    image: '/src/assets/images/seal_hand_press_d2_1797842228923.jpg',
    schematicType: 'hand-press-d2',
  },
  {
    id: 'hand-press-d2-milk-can',
    code: 'ENP-HP-D2M',
    name: 'Hand Press D2 Seals (Cord & Wire Edition)',
    category: 'Drum & Meter',
    industries: [
      'Milk / Dairy Industries & Food ingredients',
      'Petro Chemicals / Solvent Chemicals / Liquids',
      'Edible Oil & Solvent',
      'Lubricants & Grease',
      'Coal & Minerals',
    ],
    summary:
      'Extended-anchor Hand Press D2 variant pre-paired with stainless/nylon sealing cord for dairy collection churns, chemical drums, and bulk oil tankers.',
    standard: 'Food-Contact & Solvent Grade',
    tensileStrength: '240 N',
    material: 'Food-Grade Virgin Polypropylene + Braided Cord / SS Wire',
    dimensions: 'Body 24 × 18 mm · Pre-Cut Cord 200 mm',
    serialization: 'Laser-Etched Route Code, Batch Date & Serial',
    applications: ['Milk Collection Cans', 'Solvent & Oil Drums', 'Mineral Sample Bags'],
    colors: ['Cobalt Blue', 'White', 'Signal Yellow'],
    image: '/src/assets/images/seal_hand_press_d2m_1797842229096.jpg',
    schematicType: 'hand-press-d2-wire',
  },
  {
    id: 'hand-press-d2-heavy',
    code: 'ENP-HP-D2H',
    name: 'Hand Press D2 Seals (Heavy-Duty Barrel Edition)',
    category: 'Drum & Meter',
    industries: ['Edible Oil & Solvent'],
    summary:
      'Reinforced heavy-wall Hand Press D2 seal engineered specifically for high-capacity edible oil tankers and solvent manifold hatches.',
    standard: 'Heavy Liquid & Tanker Grade',
    tensileStrength: '275 N',
    material: 'High-Density Virgin Copolymer + Stainless Anchor Insert',
    dimensions: 'Body 26 × 20 mm · Wire Aperture 1.5 mm',
    serialization: 'Laser-Engraved Tanker ID & Batch Serial',
    applications: ['Edible Oil Road Tankers', 'Bulk Solvent Valve Locks', 'Refinery Drums'],
    colors: ['Signal Yellow', 'Crimson Red', 'Cobalt Blue'],
    image: '/src/assets/images/seal_hand_press_d2h_1797842230406.jpg',
    schematicType: 'hand-press-d2-hd',
  },
  {
    id: 'ab4-lock',
    code: 'ENP-AB-04',
    name: 'AB4 Lock',
    category: 'Drum & Meter',
    industries: [
      'Petro Chemicals / Solvent Chemicals / Liquids',
      'Edible Oil & Solvent',
      'Protein & Grocery',
      'Fire Extinguishers',
      'Energy / Water & Gas Meter',
    ],
    summary:
      'High-integrity 4-tab snap security lock engineered for chemical drum plugs, fire extinguisher pins, utility meters, and edible oil valves.',
    standard: 'Chemical & Utility Grade',
    tensileStrength: '340 N',
    material: 'Solvent-Resistant Acetal & Reinforced Polymer',
    dimensions: 'Body 28 × 20 mm · Wire / Strap Aperture 2.2 mm',
    serialization: 'Laser-Engraved Sequential Numbering & Company Code',
    applications: ['Fire Extinguishers', 'Solvent Drum Plugs', 'Gas & Water Meters'],
    colors: ['Crimson Red', 'Cobalt Blue', 'Signal Yellow'],
    image: '/src/assets/images/seal_ab4_lock_1797842230486.jpg',
    schematicType: 'ab4-lock',
  },
  {
    id: 'ab4-lock-gi-wire',
    code: 'ENP-AB4-GI',
    name: 'AB 4 Lock with GI Wire',
    category: 'Drum & Meter',
    industries: ['Lubricants & Grease', 'Energy / Water & Gas Meter'],
    summary:
      'Pre-threaded AB4 4-tab locking capsule paired with corrosion-resistant twisted galvanized iron (GI) wire for lubricant drum bungs and energy meters.',
    standard: 'Utility & Lubricant Drum Spec',
    tensileStrength: '360 N',
    material: 'Reinforced Polymer Lock + Twisted Galvanized Iron Wire',
    dimensions: 'Wire Ø 1.0 mm · Length 250 mm · Body 28 × 20 mm',
    serialization: 'Laser-Etched Utility Code & Sequential Serial',
    applications: ['Lubricant & Grease Drums', 'Electricity & Gas Meters', 'Transformer Panels'],
    colors: ['Signal Yellow', 'Cobalt Blue', 'Crimson Red'],
    image: '/src/assets/images/seal_ab4_gi_wire_1797842229774.jpg',
    schematicType: 'ab4-gi-wire',
  },
  {
    id: 'cap-seals-metal',
    code: 'ENP-CM-50',
    name: 'Cap Seals - Metal',
    category: 'Drum & Meter',
    industries: [
      'Petro Chemicals / Solvent Chemicals / Liquids',
      'Edible Oil & Solvent',
      'Lubricants & Grease',
    ],
    summary:
      'Heavy-gauge tinplate crimped metal cap seals protecting 210L steel drums against adulteration or siphoning in petrochemical, lubricant, and edible oil transit.',
    standard: '2" & 3/4" Steel Drum Bung Standard',
    tensileStrength: 'Crimped Tamper-Break Flange',
    material: 'Galvanized Tinplate Steel + Solvent-Proof Gasket',
    dimensions: 'Fits 50 mm (2") & 19 mm (3/4") Drum Bungs',
    serialization: 'Custom Die-Stamped Logo & Sequential Lot Code',
    applications: ['Lubricant & Grease Barrels', '210L Solvent Barrels', 'Edible Oil Barrels'],
    colors: ['Natural Tinplate', 'Industrial Blue', 'Signal Red'],
    image: '/src/assets/images/seal_cap_metal_1797842232061.jpg',
    schematicType: 'cap-metal',
  },
  {
    id: 'aluminium-cap-seal',
    code: 'ENP-AC-35',
    name: 'Aluminium Cap Seal (35 mm)',
    category: 'Drum & Meter',
    industries: [
      'Pharma API-Bulk-Drugs',
      'Petro Chemicals / Solvent Chemicals / Liquids',
      'Edible Oil & Solvent',
      'Lubricants & Grease',
    ],
    summary:
      'Precision-formed 35 mm crimped aluminium cap closure with tear-off skirt and custom embossed logo for minor drum bungs and chemical canisters.',
    standard: 'Drum Bung Pilfer-Proof Standard',
    tensileStrength: 'Crimped Tamper-Break Tab',
    material: 'Food & Pharma Grade Natural Aluminium + EPDM Gasket',
    dimensions: 'Diameter 35 mm (3/4" Port)',
    serialization: 'Custom Die-Embossed Brand Logo & Tear-Off Strip',
    applications: ['API & Solvent Barrels', 'Lubricant & Grease Drums', 'Edible Oil Pails'],
    colors: ['Natural Silver', 'Anodized Blue', 'Anodized Gold'],
    image: '/src/assets/images/seal_alum_cap_35_1797842266679.jpg',
    schematicType: 'aluminium-cap',
  },
  {
    id: 'aluminium-cap-seals-70',
    code: 'ENP-AC-70',
    name: 'Aluminium Cap Seals (70 / 80 mm)',
    category: 'Drum & Meter',
    industries: [
      'Petro Chemicals / Solvent Chemicals / Liquids',
      'Edible Oil & Solvent',
      'Lubricants & Grease',
    ],
    summary:
      'Large-format 70 mm and 80 mm crimped aluminium cap seals engineered for primary 2" barrel bung openings in petrochemicals, edible oils, and grease.',
    standard: '2" Drum Primary Bung Spec',
    tensileStrength: 'Heavy Crimped Skirt',
    material: 'Heavy-Gauge Aluminium + Solvent-Resistant Gasket',
    dimensions: 'Diameters 70 mm / 80 mm',
    serialization: 'Custom Die-Embossed Corporate Crest & Lot Mark',
    applications: ['210L Chemical Drums', 'Edible Oil Drums', 'Lubricant Barrels'],
    colors: ['Natural Silver', 'Anodized Blue', 'Anodized Red'],
    image: '/src/assets/images/seal_alum_cap_70_1797842267045.jpg',
    schematicType: 'aluminium-cap-70',
  },
  {
    id: 'aluminium-cap-emboss',
    code: 'ENP-AC-80E',
    name: 'Aluminium Cap Seal (Self-Embossed Edition)',
    category: 'Drum & Meter',
    industries: [
      'Petro Chemicals / Solvent Chemicals / Liquids',
      'Edible Oil & Solvent',
      'Lubricants & Grease',
    ],
    summary:
      'Custom self-embossed anodized aluminium drum seal offering tamper-evident color contrast and high-relief brand security for export liquid barrels.',
    standard: 'Custom Branded Drum Closure',
    tensileStrength: 'Crimped Tamper-Break Tab',
    material: 'Anodized Aluminium Alloy + Chemical Liner',
    dimensions: 'Diameters 35 mm / 70 mm / 80 mm',
    serialization: 'High-Relief Self-Embossed Logo & Serial Code',
    applications: ['Specialty Solvents', 'Export Lubricants', 'Bulk Edible Oils'],
    colors: ['Anodized Gold', 'Anodized Blue', 'Natural Silver'],
    image: '/src/assets/images/seal_alum_cap_emboss_1797842266959.jpg',
    schematicType: 'aluminium-cap-emboss',
  },
  {
    id: 'plastic-cap-seal',
    code: 'ENP-PC-50',
    name: 'Plastic Cap Seal',
    category: 'Drum & Meter',
    industries: ['Petro Chemicals / Solvent Chemicals / Liquids', 'Lubricants & Grease'],
    summary:
      'Snap-on tamper-evident polymer bung cover designed for rapid hand or mallet installation over liquid chemical and lubricant drum closures.',
    standard: 'Liquid Drum Snap-Cap Standard',
    tensileStrength: 'Tear-Ring Tamper Evidence',
    material: 'Chemical-Resistant Virgin HDPE / PP',
    dimensions: 'Fits 50 mm (2") & 19 mm (3/4") Drum Ports',
    serialization: 'Molded Brand Monogram & Batch Code',
    applications: ['Lubricant & Grease Drums', 'Liquid Chemical Drums', 'Solvent Jerrycans'],
    colors: ['Cobalt Blue', 'White', 'Crimson Red', 'Yellow'],
    image: '/src/assets/images/seal_plastic_cap_1797842267147.jpg',
    schematicType: 'cap-plastic',
  },
  {
    id: 'ball-wire-seals',
    code: 'ENP-BW-14',
    name: 'Ball Wire Seals',
    category: 'Cable & Wire',
    industries: ['Courier & Post'],
    summary:
      'Compact precision ball-clutch wire seal engineered for registered courier sacks, airmail pouches, and tight-eyelet postal hasps.',
    standard: 'Postal & Courier Wire Lock Spec',
    tensileStrength: '2.4 kN',
    material: 'Die-Cast Alloy Head + Braided Galvanized Steel Wire',
    dimensions: 'Wire Ø 1.5 mm · Length 220 mm',
    serialization: 'Laser-Etched Serial Number & Postal Hub Code',
    applications: ['Courier Mailbags', 'Postal Dispatch Pouches', 'Cash Transit Bags'],
    colors: ['Steel Blue', 'Natural Alloy', 'Charcoal'],
    image: '/src/assets/images/seal_ball_wire_1797842267504.jpg',
    schematicType: 'ball-wire',
  },
  {
    id: 'wire-seals-e-type',
    code: 'ENP-WE-18',
    name: 'Wire Seals, E Type',
    category: 'Cable & Wire',
    industries: ['Courier & Post'],
    summary:
      'Tamper-evident E-type compact alloy wire seal featuring a one-way internal spring catch for courier crates, security pouches, and express parcels.',
    standard: 'Courier & Parcel Wire Lock',
    tensileStrength: '2.8 kN',
    material: 'Anodized Alloy Lock Body + Galvanized Wire Rope',
    dimensions: 'Wire Ø 1.8 mm · Length 250 mm',
    serialization: 'Permanent Fiber-Laser Barcode & Serial',
    applications: ['Express Courier Crates', 'Bonded Parcel Sacks', 'Security Pouches'],
    colors: ['Cobalt Blue', 'Signal Red', 'Charcoal'],
    image: '/src/assets/images/seal_wire_e_type_1797842268042.jpg',
    schematicType: 'wire-e-type',
  },
  {
    id: 'rfid-cable-seals',
    code: 'ENP-RF-C8',
    name: 'RFID Cable Seals',
    category: 'RFID E-Seals',
    industries: ['Edible Oil & Solvent', 'Coal & Minerals', 'RFID'],
    summary:
      'Flexible UHF 865–867 MHz electronic cable seal combining braided galvanized wire versatility with contactless RFID gate verification for tankers and mineral wagons.',
    standard: 'ISO 18000-6 Class 1 Gen2 · ISO 17712',
    tensileStrength: '12.0 kN',
    material: 'Polycarbonate RFID Head + Braided Steel Wire Rope',
    dimensions: '865–867 MHz · Cable Ø 3.5 mm · Length 300 mm',
    serialization: 'Locked UHF EPC/TID + Laser QR & Serial Number',
    applications: ['Coal & Mineral Railcars', 'Edible Oil Tankers', 'Automated Freight Gates'],
    colors: ['Charcoal Gray', 'Signal Yellow'],
    image: '/src/assets/images/seal_rfid_cable_1797842269524.jpg',
    schematicType: 'rfid-cable',
  },
  {
    id: 'rfid-cable-seals-long',
    code: 'ENP-RF-C12',
    name: 'RFID Cable Seals (Long-Span Tanker Edition)',
    category: 'RFID E-Seals',
    industries: ['Edible Oil & Solvent'],
    summary:
      'Extended-length 500 mm UHF RFID wire-rope seal built for multi-valve edible oil road tankers and wide-span manifold hatches.',
    standard: 'ISO 18000-6 Class 1 Gen2 · Long Span',
    tensileStrength: '13.5 kN',
    material: 'Polycarbonate RFID Head + 5.0 mm Galvanized Steel Rope',
    dimensions: '865–867 MHz · Cable Ø 5.0 mm · Length 500 mm',
    serialization: 'Locked UHF EPC/TID + Laser QR & Tanker Serial',
    applications: ['Multi-Valve Oil Tankers', 'Wide Manifold Hatches', 'Bulk Solvent ISO Tanks'],
    colors: ['Signal Yellow', 'Charcoal Gray'],
    image: '/src/assets/images/seal_rfid_cable_long_1797842306902.jpg',
    schematicType: 'rfid-cable-long',
  },
  {
    id: 'ball-lock-seal',
    code: 'ENP-BK-12',
    name: 'Ball Lock Seal',
    category: 'Bolt & Container',
    industries: [
      'Logistics / Transports',
      'Warehouse / Supply Chain',
      'Courier & Post',
      'Airlines & Cargos',
    ],
    summary:
      'Fixed-length galvanized steel strap seal featuring a tamper-resistant ball-catch locking housing for box trucks, railcars, air cargo, and warehouse doors.',
    standard: 'Indicative Freight Transit Spec',
    tensileStrength: '1.9 kN',
    material: 'Galvanized Cold-Rolled Steel Strip + Ball-Catch Head',
    dimensions: 'Length 215 mm · Strap Width 8.0 mm',
    serialization: 'Embossed 7-Digit Serial + Custom Prefix',
    applications: ['Dry Van Trailers', 'Warehouse Dock Doors', 'Air Cargo Wagons'],
    colors: ['Galvanized Silver', 'Industrial Blue'],
    image: '/src/assets/images/seal_ball_lock_1797842307489.jpg',
    schematicType: 'ball-lock',
  },
  {
    id: 'bar-lock-seals',
    code: 'ENP-BL-09',
    name: 'Bar Lock Seals',
    category: 'Bolt & Container',
    industries: [
      'Logistics / Transports',
      'Warehouse / Supply Chain',
      'E-commerce',
      'Courier & Post',
      'Airlines & Cargos',
    ],
    summary:
      'Heavy-gauge galvanized flat metal bar lock seal with dual internal snap rings engineered for high-vibration rail, e-commerce hubs, and cross-border road cargo.',
    standard: 'Heavy Transit Metal Strap',
    tensileStrength: '2.2 kN',
    material: 'Galvanized Cold-Rolled Steel Strip',
    dimensions: 'Length 215 mm · Width 9.5 mm',
    serialization: 'Embossed 7-Digit Serial + Custom Prefix',
    applications: ['Intermodal Containers', 'E-Commerce Linehaul', 'Bonded Warehouses'],
    colors: ['Galvanized Silver', 'Industrial Blue'],
    image: '/src/assets/images/seal_bar_lock_1797842307501.jpg',
    schematicType: 'bar-lock',
  },
  {
    id: 'pad-lock-steel',
    code: 'ENP-PDL-15',
    name: 'PAD LOCK',
    category: 'Plastic & Strip',
    industries: [
      'Logistics / Transports',
      'Warehouse / Supply Chain',
      'Cash Management & Retail',
      'Courier & Post',
      'Airlines & Cargos',
    ],
    summary:
      'Steel-wire hasp tamper padlock seal (PAD LOCK) engineered for airline catering trolleys, customs cargo cages, and high-security logistics bins.',
    standard: 'Aviation & Fleet Steel-Hasp Spec',
    tensileStrength: '340 N',
    material: 'High-Impact ABS Body + Galvanized Steel Wire Shackle',
    dimensions: 'Body 36 × 22 mm · Steel Hasp Ø 1.4 mm',
    serialization: 'Laser-Etched Serial, Barcode & Aviation Code',
    applications: ['Airline Catering Trolleys', 'Logistics Security Cages', 'Cash Boxes'],
    colors: ['Crimson Red', 'Cobalt Blue', 'Signal Yellow'],
    image: '/src/assets/images/seal_pad_lock_steel_1797842307067.jpg',
    schematicType: 'pad-lock-steel',
  },
  {
    id: 'pad-lock-seals',
    code: 'ENP-PL-16',
    name: 'Pad Lock Seals',
    category: 'Plastic & Strip',
    industries: [
      'Logistics / Transports',
      'Warehouse / Supply Chain',
      'Cash Management & Retail',
      'Courier & Post',
      'Airlines & Cargos',
    ],
    summary:
      'All-weather one-piece polypropylene Pad Lock Seal with breakable scored shackle for rapid single-handed sealing across retail cages and courier bins.',
    standard: 'Fleet & Retail Breakaway Spec',
    tensileStrength: '260 N',
    material: 'Virgin Copolymer Polypropylene (Single-Piece Mold)',
    dimensions: 'Body 34 × 24 mm · Shackle Clearance 22 mm',
    serialization: 'Laser-Etched Serial, Barcode & Fleet Code',
    applications: ['Warehouse Bins', 'Courier Roll Containers', 'Retail Totes'],
    colors: ['Cobalt Blue', 'Signal Yellow', 'White'],
    image: '/src/assets/images/seal_pad_lock_poly_1797842309120.jpg',
    schematicType: 'pad-lock',
  },
  {
    id: 'roto-seal-meter',
    code: 'ENP-RS-08',
    name: 'Roto Seal / Energy Meter Seal',
    category: 'Drum & Meter',
    industries: [
      'Logistics / Transports',
      'Warehouse / Supply Chain',
      'Energy / Water & Gas Meter',
      'RFID',
    ],
    summary:
      'Rotary-twist transparent polycarbonate & stainless wire meter/logistics seal that permanently locks the internal spool and fractures visibly if forced.',
    standard: 'Utility Meter & Fleet Tamper Spec',
    tensileStrength: '230 N',
    material: 'UV-Stabilized Clear Polycarbonate + SS 304 Wire',
    dimensions: 'Body 24 × 18 mm · Wire Ø 0.8 mm',
    serialization: 'Laser Numbering on Both Outer Shell & Inner Rotor',
    applications: ['Energy, Water & Gas Meters', 'Warehouse Calibration Boxes', 'Fleet Valves'],
    colors: ['Clear / Blue Rotor', 'Clear / Red Rotor', 'Clear / Yellow Rotor'],
    image: '/src/assets/images/seal_roto_meter_1797842309123.jpg',
    schematicType: 'roto-seal',
  },
];

// Exact ordered product IDs per numbered category (1 to 16) matching the user's specification
export const CATEGORY_PRODUCT_IDS: Record<Exclude<IndustryVertical, 'All Industries'>, string[]> = {
  'Pharma API-Bulk-Drugs': [
    'd-type-seals',
    'strip-seal-p',
    'jumbo-seal',
    'plastic-container-bolts',
    'big-flap-seals',
    'fibre-drum-fb-seals',
    'coated-coil-steel-lock',
    'rope-wire-cable-c',
    'transparent-tp4-lock',
    'aluminium-cap-seal',
  ],
  'Milk / Dairy Industries & Food ingredients': [
    'jumbo-seal',
    'container-bolt-seals',
    'rope-wire-cable-c',
    'transparent-tp4-lock',
    'hand-press-d2-seals',
    'hand-press-d2-milk-can',
  ],
  'Petro Chemicals / Solvent Chemicals / Liquids': [
    'cap-seals-metal',
    'aluminium-cap-seals-70',
    'aluminium-cap-seal',
    'aluminium-cap-emboss',
    'plastic-cap-seal',
    'rope-wire-standard',
    'transparent-tp4-lock',
    'hand-press-d2-seals',
    'ab4-lock',
    'hand-press-d2-milk-can',
  ],
  'Edible Oil & Solvent': [
    'hand-press-d2-seals',
    'cap-seals-metal',
    'aluminium-cap-seal',
    'aluminium-cap-seals-70',
    'ab4-lock',
    'aluminium-cap-emboss',
    'rope-wire-standard',
    'transparent-tp4-lock',
    'hand-press-d2-milk-can',
    'hand-press-d2-heavy',
    'rope-wire-h-type',
    'rfid-cable-seals',
    'rfid-cable-seals-long',
  ],
  'Protein & Grocery': [
    'f22-strip-seals',
    'jumbo-seal',
    'fibre-drum-fb-seals',
    'coated-coil-steel-lock',
    'ab4-lock',
    'hand-press-d2-seals',
  ],
  'Logistics / Transports': [
    'ball-lock-seal',
    'pad-lock-steel',
    'container-bolt-seals',
    'pad-lock-seals',
    'bar-lock-seals',
    'jumbo-seal',
    'rope-wire-cable-c',
    'rfid-eseal-uhf',
    'roto-seal-meter',
    'plastic-container-bolts',
  ],
  'Warehouse / Supply Chain': [
    'ball-lock-seal',
    'jumbo-seal',
    'big-flap-strip-seal',
    'container-bolt-seals',
    'pad-lock-steel',
    'pad-lock-seals',
    'bar-lock-seals',
    'rope-wire-cable-c',
    'plastic-container-bolts',
    'roto-seal-meter',
    'rfid-eseal-uhf',
  ],
  'Cash Management & Retail': [
    'd-type-seals',
    'jumbo-seal',
    'big-flap-strip-seal',
    'f22-strip-seals',
    'pad-lock-steel',
    'pad-lock-seals',
    'strip-seal-p',
  ],
  'E-commerce': [
    'd-type-seals',
    'jumbo-seal',
    'big-flap-seals',
    'big-flap-strip-seal',
    'container-bolt-seals',
    'bar-lock-seals',
    'strip-seal-p',
    'rope-wire-cable-c',
  ],
  'Courier & Post': [
    'd-type-seals',
    'jumbo-seal',
    'big-flap-seals',
    'big-flap-strip-seal',
    'container-bolt-seals',
    'bar-lock-seals',
    'plastic-container-bolts',
    'rope-wire-cable-c',
    'rfid-eseal-uhf',
    'pad-lock-seals',
    'pad-lock-steel',
    'ball-lock-seal',
    'big-flap-seals-long',
    'double-lock-plastic-strip',
    'ball-wire-seals',
    'f22-strip-seals',
    'wire-seals-e-type',
    'strip-seal-p',
  ],
  'Fire Extinguishers': [
    'f22-strip-seals',
    'ab4-lock',
    'strip-seal-p',
  ],
  'Lubricants & Grease': [
    'aluminium-cap-seal',
    'cap-seals-metal',
    'hand-press-d2-seals',
    'plastic-cap-seal',
    'aluminium-cap-seals-70',
    'aluminium-cap-emboss',
    'ab4-lock-gi-wire',
    'hand-press-d2-milk-can',
  ],
  'Energy / Water & Gas Meter': [
    'hand-press-d2-seals',
    'ab4-lock-gi-wire',
    'roto-seal-meter',
    'ab4-lock',
  ],
  'Airlines & Cargos': [
    'd-type-seals',
    'f22-strip-seals',
    'jumbo-seal',
    'big-flap-strip-seal',
    'container-bolt-seals',
    'pad-lock-steel',
    'pad-lock-seals',
    'plastic-container-bolts',
    'rope-wire-cable-c',
    'rfid-eseal-uhf',
    'bar-lock-seals',
    'ball-lock-seal',
    'strip-seal-p',
  ],
  'Coal & Minerals': [
    'jumbo-seal',
    'jumbo-seal-mini',
    'hand-press-d2-seals',
    'rope-wire-cable-c',
    'hand-press-d2-milk-can',
    'rfid-cable-seals',
  ],
  RFID: [
    'rfid-eseal-uhf',
    'rope-wire-h-type',
    'rfid-strip-seals',
    'transparent-tp4-lock',
    'rfid-cable-seals',
    'roto-seal-meter',
  ],
};

export function getProductsForIndustry(vertical: IndustryVertical): SealProduct[] {
  if (vertical === 'All Industries') {
    return SEAL_PRODUCTS;
  }
  const ids = CATEGORY_PRODUCT_IDS[vertical] ?? [];
  return ids
    .map((id) => SEAL_PRODUCTS.find((product) => product.id === id))
    .filter((product): product is SealProduct => Boolean(product));
}

export const PROOF_METRICS = [
  {
    value: '20+ Years',
    label: 'Manufacturing Heritage',
    detail: 'Serving domestic & export supply chains since early 2000s',
  },
  {
    value: 'ISO 17712',
    label: 'Clauses 4, 5 & 6 Certified',
    detail: 'Independent tensile, shear, bending & impact verification',
  },
  {
    value: '865–867 MHz',
    label: 'UHF RFID E-Seal Compliance',
    detail: 'ISO 18000-6 Class 1 Gen2 customs gateway architecture',
  },
  {
    value: 'Zero Open-Market',
    label: 'Verified Buyer Issuance',
    detail: 'Every serial range logged exclusively to verified corporate accounts',
  },
];

export const INDUSTRY_SECTORS: {
  index: string;
  vertical: Exclude<IndustryVertical, 'All Industries'>;
  title: string;
  summary: string;
  image: string;
}[] = [
  {
    index: '01',
    vertical: 'Pharma API-Bulk-Drugs',
    title: 'Pharma API-Bulk-Drugs',
    summary: 'D type, Strip P, Jumbo, Plastic Bolts, Big Flap, FB Drum, Coated Coil, Cable C, TP4 & Aluminium Cap',
    image: '/src/assets/images/ind_pharma_api_1797837422928.jpg',
  },
  {
    index: '02',
    vertical: 'Milk / Dairy Industries & Food ingredients',
    title: 'Milk / Dairy Industries & Food ingredients',
    summary: 'Jumbo Seal, Container Bolt Seals, Rope Wire C type, TP 4 Lock & Hand Press D2 Seals (2 editions)',
    image: '/src/assets/images/ind_dairy_milk_1797837422528.jpg',
  },
  {
    index: '03',
    vertical: 'Petro Chemicals / Solvent Chemicals / Liquids',
    title: 'Petro Chemicals / Solvent Chemicals / Liquids',
    summary: 'Cap Seals Metal, Aluminium Cap (3 editions), Plastic Cap, Rope Wire, TP 4, Hand Press D2 & AB4 Lock',
    image: '/src/assets/images/ind_petrochem_1797837423840.jpg',
  },
  {
    index: '04',
    vertical: 'Edible Oil & Solvent',
    title: 'Edible Oil & Solvent',
    summary: 'Hand Press D2 (3 editions), Cap Seals, Aluminium Cap (3 editions), AB4, Rope Wire, H type & RFID Cable',
    image: '/src/assets/images/ind_edible_oil_1797837423182.jpg',
  },
  {
    index: '05',
    vertical: 'Protein & Grocery',
    title: 'Protein & Grocery',
    summary: 'F22 Strip Seals, Jumbo Seal, Fibre Drum (FB), Coated Coil, AB4 Lock & Hand Press D2 Seals',
    image: '/src/assets/images/ind_protein_grocery_1797837422794.jpg',
  },
  {
    index: '06',
    vertical: 'Logistics / Transports',
    title: 'Logistics / Transports',
    summary: 'Ball Lock, PAD LOCK, Container Bolts, Pad Lock Seals, Bar Lock, Jumbo, Cable C, RFID Bolt & Roto Seal',
    image: '/src/assets/images/hero_enopeck_logistics_1797836735037.jpg',
  },
  {
    index: '07',
    vertical: 'Warehouse / Supply Chain',
    title: 'Warehouse / Supply Chain',
    summary: 'Ball Lock, Jumbo, Big Flap Strip, Container Bolts, PAD LOCK, Pad Lock Seals, Bar Lock, Cable C & RFID',
    image: '/src/assets/images/ind_warehouse_1797837423779.jpg',
  },
  {
    index: '08',
    vertical: 'Cash Management & Retail',
    title: 'Cash Management & Retail',
    summary: 'D type Seals, Jumbo Seal, Big Flap Strip Seal, F22 Strip Seals, PAD LOCK, Pad Lock Seals & Strip P',
    image: '/src/assets/images/ind_cash_retail_1797837424283.jpg',
  },
  {
    index: '09',
    vertical: 'E-commerce',
    title: 'E-commerce',
    summary: 'D type, Jumbo, Big Flap, Big Flap Strip, Container Bolts, Bar Lock, Strip P & Rope Wire C type',
    image: '/src/assets/images/ind_ecommerce_1797837459322.jpg',
  },
  {
    index: '10',
    vertical: 'Courier & Post',
    title: 'Courier & Post',
    summary: 'Double Lock Strip, Ball Wire, Wire E Type, Big Flap (2), F22, PAD LOCK, Pad Lock Seals, Bolts & Cable C',
    image: '/src/assets/images/ind_courier_post_1797837459195.jpg',
  },
  {
    index: '11',
    vertical: 'Fire Extinguishers',
    title: 'Fire Extinguishers',
    summary: 'F22 Strip Seals, AB4 Lock & Strip Seal P type',
    image: '/src/assets/images/ind_fire_safety_1797837457883.jpg',
  },
  {
    index: '12',
    vertical: 'Lubricants & Grease',
    title: 'Lubricants & Grease',
    summary: 'Aluminium Cap (3 editions), Metal & Plastic Cap Seals, Hand Press D2 (2 editions) & AB 4 Lock with GI Wire',
    image: '/src/assets/images/ind_lubricants_1797837459300.jpg',
  },
  {
    index: '13',
    vertical: 'Energy / Water & Gas Meter',
    title: 'Energy / Water & Gas Meter',
    summary: 'Hand Press D2, AB 4 Lock with GI Wire, Roto Seal / Energy Meter Seal & AB4 Lock',
    image: '/src/assets/images/ind_utility_meter_1797837461624.jpg',
  },
  {
    index: '14',
    vertical: 'Airlines & Cargos',
    title: 'Airlines & Cargos',
    summary: 'D type, F22, Jumbo, Big Flap Strip, Container Bolts, PAD LOCK, Pad Lock Seals, Cable C, RFID Bolt & Bar Lock',
    image: '/src/assets/images/ind_air_cargo_1797837464264.jpg',
  },
  {
    index: '15',
    vertical: 'Coal & Minerals',
    title: 'Coal & Minerals',
    summary: 'Jumbo Seal, Jumbo Seal Mini, Hand Press D2 (2 editions), Rope Wire C type & RFID Cable Seals',
    image: '/src/assets/images/ind_coal_minerals_1797837463345.jpg',
  },
  {
    index: '16',
    vertical: 'RFID',
    title: 'RFID',
    summary: 'RFID Container Bolt Seals, Rope Wire H type, RFID Strip Seals, TP 4 Lock, RFID Cable Seals & Roto Seal',
    image: '/src/assets/images/hero_enopeck_rfid_port_1797836738869.jpg',
  },
];
