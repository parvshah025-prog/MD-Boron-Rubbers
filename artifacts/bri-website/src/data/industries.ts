export interface IndustryProduct {
  name: string;
  slug?: string;
  tempRange: string;
  compliance: string[];
  applications: string[];
}

export interface Industry {
  id: string;
  name: string;
  slug: string;
  externalUrl?: string;
  products: IndustryProduct[];
  applications: string[];
  description?: string;
  heroImage?: string;
}

export const industries: Industry[] = [
  {
    id: "automotive",
    name: "Automotive OEMs",
    slug: "automotive",
    heroImage: "/images/industry-automotive.jpg",
    description: "High-performance elastomers for engine, fuel, and drivetrain systems.",
    products: [
      { name: "NBR Oil & Fuel Service Sheet — AutoSeal Pro™", slug: "nbr-oil-fuel-service-sheet-automotive", tempRange: "−35°C to +120°C", compliance: ["ASTM D2000"], applications: ["Engine Gaskets", "Fuel System Seals"] },
      { name: "FKM/Viton® High-Temperature Sheet — ThermoMax Elite™", slug: "fkm-viton-thermomax-elite-automotive", tempRange: "−20°C to +230°C", compliance: ["ASTM D2000", "SAE J200"], applications: ["Turbocharger Seals", "EGR Gaskets"] },
      { name: "Silicone Automotive/EV Sheet — FlexiTemp Master™", slug: "silicone-automotive-ev-flexitemp-master", tempRange: "−60°C to +230°C", compliance: ["ASTM D2000", "RoHS"], applications: ["EV Battery Sealing", "Thermal Barriers"] }
    ],
    applications: ["Engine Gaskets", "Fuel System", "Turbocharger Seals", "EV Battery Sealing", "Thermal Barriers"]
  },
  {
    id: "railways",
    name: "Metro & Railways",
    slug: "railways",
    heroImage: "/images/industry-railways.jpg",
    description: "Fire-safe, anti-static, and weather-resistant grades for rolling stock.",
    products: [
      { name: "Fire-Retardant Railway Rubber Sheet — RailGuard™ (EN 45545-2)", slug: "fire-retardant-railway-rubber-sheet-en45545", tempRange: "−60°C to +200°C", compliance: ["EN 45545-2", "UL 94 V-0"], applications: ["Interior Lining", "Cable-Run Protection"] },
      { name: "Electrical Insulation Mat — MetroShield™ (IS 15652 / IEC 61111)", slug: "electrical-insulation-mat-railway-metro-is15652", tempRange: "−25°C to +70°C", compliance: ["IS 15652:2006", "IEC 61111"], applications: ["Switchgear Rooms", "Substations"] },
      { name: "Anti-Static (ESD) Silicone Sheet — StaticGuard™", slug: "anti-static-esd-silicone-sheet-railway", tempRange: "−60°C to +200°C", compliance: ["BS IEC 61340-5-1", "MIL-PRF-83528"], applications: ["ESD Work Surfaces", "Equipment Isolation"] }
    ],
    applications: ["Interior Lining", "Cable-Run Protection", "Substation Flooring", "ESD Work Surfaces"]
  },
  {
    id: "aerospace",
    name: "Aerospace & Defence",
    slug: "aerospace",
    heroImage: "/images/industry-aerospace.jpg",
    description: "Precision-grade elastomers for extreme-condition aerospace applications.",
    products: [
      { name: "FKM/Viton® Aerospace Grade Sheet — AeroFlex MilSpec™", slug: "fkm-viton-aeroflex-milspec-aerospace", tempRange: "−20°C to +230°C", compliance: ["AMS3216G", "ASTM D2000"], applications: ["Fuel Pump Seals", "Hydraulic System Gaskets"] },
      { name: "CSM/Hypalon® Sheet — ThermalGuard Pro™", slug: "csm-hypalon-thermalguard-pro-aerospace", tempRange: "−40°C to +120°C", compliance: ["MIL-spec", "Chemical Resistant"], applications: ["Radome Seals", "Cable Sheathing"] },
      { name: "EPDM Weather & Ozone-Resistant Sheet — EnviroSeal Supreme™", slug: "epdm-enviroseal-supreme-aerospace", tempRange: "−50°C to +150°C", compliance: ["ASTM D2000", "ASTM D1149"], applications: ["Ground-Support Equipment Seals", "Environmental Enclosure Seals"] }
    ],
    applications: ["Fuel Seals", "Hydraulic Gaskets", "Radome Seals", "Ground-Support Equipment"]
  },
  {
    id: "mining",
    name: "Mining & Cement",
    slug: "mining",
    heroImage: "/images/industry-mining.jpg",
    description: "Ultra-abrasion-resistant grades built for the harshest material handling.",
    products: [
      { name: "Anti-Abrasive Rubber Sheet — MineGuard Pro™", slug: "anti-abrasive-rubber-sheet-mining-cement", tempRange: "Mining/cement process temperatures", compliance: ["ASTM D412", "ASTM D624"], applications: ["Chute Linings", "Transfer Point Protection"] },
      { name: "Shot-Blasting Impact Protection Rubber Sheet — BlastShield™", slug: "shot-blasting-impact-protection-rubber-sheet", tempRange: "Surface preparation & maintenance operations", compliance: ["ASTM D412", "ISO 2230"], applications: ["Shot-Blasting Room Liners", "Crusher Guard Lining"] },
      { name: "Conveyor Skirt Board System — MineShield Pro™", slug: "conveyor-skirt-board-rubber-mining-cement", tempRange: "Mining/cement process temperatures", compliance: ["ASTM D412", "ASTM D624"], applications: ["Conveyor Belt Skirt Seals", "Dust Suppression"] },
      { name: "Chute Lining System — ArmorLite Ultra™", slug: "chute-lining-rubber-sheet-mining-cement", tempRange: "Mining/cement process temperatures", compliance: ["ASTM D412", "ISO 2230"], applications: ["Limestone/Clinker Chute Linings", "Crusher Discharge Linings"] },
      { name: "FRAS Underground Mining Protection Sheet — SafeGuard FRAS™", slug: "fras-underground-mining-rubber-sheet-mdg3608", tempRange: "Underground mining ambient temperatures", compliance: ["MDG 3608", "IEC 61340"], applications: ["Ventilation Seals", "Underground Curtains"] }
    ],
    applications: ["Conveyor Skirts", "Chute Liners", "Underground Protection", "Blast Protection"]
  },
  {
    id: "oil-gas",
    name: "Oil & Gas",
    slug: "oil-gas",
    heroImage: "/images/industry-oil-gas.jpg",
    description: "API-grade, hydrocarbon-resistant elastomers for upstream and downstream.",
    products: [
      { name: "NBR 100% Buna-N Sheet", slug: "nbr-buna-n", tempRange: "−35°C to +120°C", compliance: ["Oil Resistant", "ASTM D2000"], applications: ["Pump Seals", "Valve Packing"] },
      { name: "Viton® FKM Rubberised Fabric", slug: "viton-coated-fabric", tempRange: "−20°C to +200°C", compliance: ["Chemical Resistant", "Flexible"], applications: ["Flexible Joint Covers", "Chemical Curtains"] },
      { name: "Fabric-Insert Diaphragm NBR/Nylon", slug: "nbr-nylon-diaphragm", tempRange: "−20°C to +100°C", compliance: ["High Pressure", "Reinforced"], applications: ["Control Valve Diaphragms", "Pump Diaphragms"] },
      { name: "Silicone Rubber Sheet", slug: "silicone-oil-gas", tempRange: "−60°C to +230°C", compliance: ["High Temp", "FDA"], applications: ["High-Temp Gaskets", "Oven Seals"] }
    ],
    applications: ["Pump Seals", "Pipeline Gaskets", "Valve Packing", "Diaphragms"]
  },
  {
    id: "engineering",
    name: "Engineering & EPCs",
    slug: "engineering",
    heroImage: "/images/industry-engineering.jpg",
    description: "General-purpose and specialist grades for infrastructure and plant projects.",
    products: [
      { name: "EPDM/Multi-Polymer Thermal Expansion Joint Sheet — ThermoFlex Pro™", slug: "thermal-expansion-joint-rubber-sheet-epc", tempRange: "−50°C to +200°C", compliance: ["ASTM D2000", "ASTM F37"], applications: ["Boiler & Steam-Line Joints", "Process-Line Joints"] },
      { name: "High-Performance Flange Gasket Sheet — SealMaster Elite™", slug: "industrial-flange-gasket-sheet-cna-epdm-fkm", tempRange: "−40°C to +370°C", compliance: ["ASME B16.5", "ASTM F104"], applications: ["Flanged Pipe Joints", "Pressure-Vessel Gaskets"] },
      { name: "Multi-Purpose Equipment Protection Sheet — InduShield Universal™", slug: "multi-purpose-equipment-protection-rubber-sheet", tempRange: "−40°C to +120°C", compliance: ["IS 15652", "IS 5424"], applications: ["Equipment Isolation", "Switchgear Flooring"] }
    ],
    applications: ["Expansion Joints", "Flange Gaskets", "Equipment Protection", "Switchgear Flooring"]
  },
  {
    id: "pharma",
    name: "Pharma & Food",
    slug: "pharma",
    heroImage: "/images/industry-pharma.jpg",
    description: "FDA-compliant, WRAS-approved, and food-safe rubber for sterile applications.",
    products: [
      { name: "FDA-Compliant Silicone Sheet", slug: "fda-silicone", tempRange: "−60°C to +230°C", compliance: ["FDA 21 CFR", "USP Class VI"], applications: ["Autoclave Seals", "Sterile Processing Equipment"] },
      { name: "Potable-Water EPDM Membrane", slug: "potable-epdm", tempRange: "−45°C to +150°C", compliance: ["WRAS BS 6920", "FDA"], applications: ["Water Treatment Gaskets", "Tank Liners"] },
      { name: "White Food-Grade NR/EPDM", slug: "food-grade-nr-epdm", tempRange: "−30°C to +100°C", compliance: ["FDA", "EC 1935/2004"], applications: ["Food Conveyor Profiles", "Dairy Equipment Seals"] }
    ],
    applications: ["Autoclave Seals", "Pump Diaphragms", "CIP Gaskets", "Tank Lining"]
  },
  {
    id: "chemical",
    name: "Chemical Industry",
    slug: "chemical",
    heroImage: "/images/industry-chemical.jpg",
    description: "Chemical-resistant elastomers rated for aggressive acids, alkalis, and solvents.",
    products: [
      { name: "Viton® FKM Sheet — Chemical Grade", slug: "viton-chemical", tempRange: "−20°C to +200°C", compliance: ["Chemical Resistant", "ASTM D2000"], applications: ["Chemical Storage Tank Lining", "Acid-Resistant Gaskets"] },
      { name: "EPDM Chemical-Resistant Sheet", slug: "epdm-chemical", tempRange: "−45°C to +150°C", compliance: ["Ozone Resistant", "Alkali Resistant"], applications: ["Alkali Service Seals", "Water Treatment"] },
      { name: "Butyl (IIR) Acid-Service Sheet", slug: "butyl-acid", tempRange: "−45°C to +120°C", compliance: ["Gas Impermeable", "Acid Resistant"], applications: ["Acid Vessel Lining", "Fume Hoods"] }
    ],
    applications: ["Tank Lining", "Acid-Resistant Gaskets", "Alkali Service", "Fume Hood Seals"]
  },
  {
    id: "industrial",
    name: "Industrial (General)",
    slug: "industrial",
    heroImage: "/images/industry-industrial.jpg",
    description: "Bestselling general-purpose grades for across-the-board industrial sealing and lining.",
    products: [
      { name: "Natural Rubber (NR) Sheet — General Purpose", slug: "nr-general", tempRange: "−55°C to +80°C", compliance: ["High Tensile", "Abrasion Resistant"], applications: ["Machine Mounts", "Gaskets", "Matting"] },
      { name: "SBR Rubber Sheet — Economy Grade", slug: "sbr-economy", tempRange: "−50°C to +100°C", compliance: ["General Purpose", "Cost-Effective"], applications: ["Flooring", "Gaskets", "Anti-Vibration Pads"] },
      { name: "Neoprene (CR) Sheet — Standard Grade", slug: "neoprene-standard", tempRange: "−35°C to +120°C", compliance: ["Oil Resistant", "Weather Resistant"], applications: ["Conveyor Seals", "Protective Covers", "Weather Strips"] }
    ],
    applications: ["Machine Mounts", "General Gaskets", "Flooring", "Anti-Vibration Pads"]
  },
  {
    id: "construction",
    name: "Construction & Infrastructure",
    slug: "construction",
    heroImage: "/images/industry-construction.jpg",
    description: "Durable waterproofing, sealing, structural and high-voltage insulation rubber for civil and power infrastructure.",
    products: [
      { name: "Natural Rubber Structural Bearing Pad — BridgeGuard Pro™", slug: "bridgeguard-pro-nr-bearing-pad-construction", tempRange: "−55°C to +80°C", compliance: ["IRC:83", "BS 5400", "AASHTO"], applications: ["Bridge Bearings", "Structural Isolation Pads"] },
      { name: "EPDM Waterproofing Membrane Sheet — AquaShield Elite™", slug: "aquashield-elite-epdm-waterproofing-construction", tempRange: "−45°C to +150°C", compliance: ["ASTM D4637", "UV Resistant"], applications: ["Flat Roof Waterproofing", "Pond Liners"] },
      { name: "Neoprene (CR) Construction Sealing Sheet — SealMaster Flex™", slug: "neoprene-cr-construction-sealing-sheet", tempRange: "−40°C to +120°C", compliance: ["ASTM D2000", "IS 6240", "UL 94 V-0"], applications: ["Highway Expansion Joints", "Marine/Port Sealing"] },
      { name: "High-Voltage Silicone Insulator Housing — PowerGuard Silicone™", slug: "high-voltage-silicone-insulator-housing", tempRange: "−50°C to +200°C", compliance: ["IS 13381", "IEC 62217"], applications: ["Transmission Line Insulators", "Substation Insulators"] }
    ],
    applications: ["Waterproofing", "Expansion Joints", "Bridge Bearings", "High-Voltage Insulators"]
  },
  {
    id: "radiation",
    name: "Radiation Shielding",
    slug: "radiation",
    externalUrl: "https://www.radiationshielding.in/",
    description: "BARC-collaborated neutron and gamma shielding compounds and sheets.",
    products: [
      { name: "Lead Rubber Sheet", tempRange: "−10°C to +60°C", compliance: ["X-Ray Shielding", "Gamma Shielding"], applications: ["Radiation Therapy Rooms", "X-Ray Suites"] },
      { name: "Boron Polyethylene", tempRange: "−20°C to +80°C", compliance: ["Neutron Moderation"], applications: ["Reactor Shielding", "Neutron Beam Ports"] },
      { name: "Pure Polyethylene Shielding Grade", tempRange: "−20°C to +80°C", compliance: ["High Density", "Neutron Scattering"], applications: ["Reactor Walls", "Shielding Bunkers"] }
    ],
    applications: ["Nuclear Shielding", "X-Ray Rooms", "NDT", "Reactor Walls"]
  },
  {
    id: "compounds",
    name: "Rubber Compounds",
    slug: "compounds",
    externalUrl: "https://compounds.boronrubbersindia.com/",
    description: "Custom rubber compounding — visit our dedicated compounds portal.",
    products: [],
    applications: []
  }
];

export const regularIndustries = industries.filter(i => !i.externalUrl);
export const findMyRubberIndustries = industries.filter(i => !i.externalUrl && i.id !== "radiation" && i.id !== "compounds");
