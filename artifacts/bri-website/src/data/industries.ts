export interface IndustryProduct {
  name: string;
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
}

export const industries: Industry[] = [
  {
    id: "automotive",
    name: "Automotive OEMs",
    slug: "automotive",
    description: "High-performance elastomers for engine, fuel, and drivetrain systems.",
    products: [
      { name: "VITON® / FKM Rubber Sheet", tempRange: "−20°C to +230°C", compliance: ["ASTM D2000", "RoHS"], applications: ["Engine Gaskets", "Fuel System Seals"] },
      { name: "Butyl (IIR) Sheet", tempRange: "−45°C to +120°C", compliance: ["RoHS"], applications: ["Vibration Dampers", "Tire Inner Liners"] },
      { name: "NBR Oil & Fuel Grade", tempRange: "−35°C to +120°C", compliance: ["ASTM D2000"], applications: ["Oil Seals", "Intake Manifold Gaskets"] }
    ],
    applications: ["Engine Gaskets", "Fuel System", "Oil Seals", "Vibration Dampers", "Intake Manifolds"]
  },
  {
    id: "railways",
    name: "Metro & Railways",
    slug: "railways",
    description: "Fire-safe, anti-static, and weather-resistant grades for rolling stock.",
    products: [
      { name: "Anti-Static Neoprene Sheet", tempRange: "−35°C to +90°C", compliance: ["EN 45545", "Anti-Static"], applications: ["Cable Trays", "Switchboard Mats"] },
      { name: "Fire-Retardant Neoprene / Boron-Flex", tempRange: "−20°C to +100°C", compliance: ["BS 6853", "EN 45545"], applications: ["Platform Seals", "Coach Interiors"] },
      { name: "Electrical Insulation Mats", tempRange: "−10°C to +55°C", compliance: ["IS 15652 Class 0–4", "1kV–36kV"], applications: ["Switchgear Rooms", "Substations"] },
      { name: "EPDM Platform Seal", tempRange: "−45°C to +150°C", compliance: ["Ozone Resistant", "UV Resistant"], applications: ["Platform Gap Seals", "Door Profiles"] }
    ],
    applications: ["Platform Seals", "Cable Trays", "Door Profiles", "Switchboard Mats", "Coach Interiors"]
  },
  {
    id: "aerospace",
    name: "Aerospace & Defence",
    slug: "aerospace",
    description: "Precision-grade elastomers for extreme-condition aerospace applications.",
    products: [
      { name: "FKM (Viton®) Rubber Sheet", tempRange: "−20°C to +230°C", compliance: ["Aero Grade", "ASTM D2000"], applications: ["Fuel Pump Seals", "Hydraulic System Gaskets"] },
      { name: "CSM (Hypalon®) Sheet", tempRange: "−40°C to +120°C", compliance: ["Chemical Resistant", "Ozone Resistant"], applications: ["Radome Seals", "Cable Sheathing"] },
      { name: "Self-Extinguishing Boron Sheet", tempRange: "−20°C to +80°C", compliance: ["BARC", "Self-Extinguishing"], applications: ["Shielding Panels", "Control Room Seals"] }
    ],
    applications: ["Fuel Seals", "Hydraulic Gaskets", "Radome Seals", "Shielding Panels"]
  },
  {
    id: "mining",
    name: "Mining & Cement",
    slug: "mining",
    description: "Ultra-abrasion-resistant grades built for the harshest material handling.",
    products: [
      { name: "Skirt-Board NR/SBR Sheet", tempRange: "−50°C to +80°C", compliance: ["DIN 53516", "Abrasion Grade"], applications: ["Conveyor Belt Skirt Seals", "Hopper Liners"] },
      { name: "Chute-Lining Extra Abrasion Grade", tempRange: "−10°C to +80°C", compliance: ["High Abrasion", "Impact Resistant"], applications: ["Material Chute Liners", "Transfer Point Protection"] },
      { name: "Shot-Blasting Rubber Sheet", tempRange: "−10°C to +60°C", compliance: ["Tear Resistant"], applications: ["Shot Blast Cabinet Liners", "Blast Protection Screens"] }
    ],
    applications: ["Conveyor Skirts", "Chute Liners", "Hopper Liners", "Blast Protection"]
  },
  {
    id: "oil-gas",
    name: "Oil & Gas",
    slug: "oil-gas",
    description: "API-grade, hydrocarbon-resistant elastomers for upstream and downstream.",
    products: [
      { name: "NBR 100% Buna-N Sheet", tempRange: "−35°C to +120°C", compliance: ["Oil Resistant", "ASTM D2000"], applications: ["Pump Seals", "Valve Packing"] },
      { name: "Viton® FKM Rubberised Fabric", tempRange: "−20°C to +200°C", compliance: ["Chemical Resistant", "Flexible"], applications: ["Flexible Joint Covers", "Chemical Curtains"] },
      { name: "Fabric-Insert Diaphragm NBR/Nylon", tempRange: "−20°C to +100°C", compliance: ["High Pressure", "Reinforced"], applications: ["Control Valve Diaphragms", "Pump Diaphragms"] },
      { name: "Silicone Rubber Sheet", tempRange: "−60°C to +230°C", compliance: ["High Temp", "FDA"], applications: ["High-Temp Gaskets", "Oven Seals"] }
    ],
    applications: ["Pump Seals", "Pipeline Gaskets", "Valve Packing", "Diaphragms"]
  },
  {
    id: "engineering",
    name: "Engineering & EPCs",
    slug: "engineering",
    description: "General-purpose and specialist grades for infrastructure and plant projects.",
    products: [
      { name: "Commercial NR/SBR Blend Sheet", tempRange: "−20°C to +70°C", compliance: ["General Purpose", "Abrasion Resistant"], applications: ["Expansion Joints", "Bearing Pads"] },
      { name: "EPDM Waterproof Membrane", tempRange: "−45°C to +150°C", compliance: ["UV Resistant", "Ozone Resistant"], applications: ["Roofing Membranes", "Expansion Joint Seals"] },
      { name: "Chloroprene (Neoprene) Sheet", tempRange: "−35°C to +120°C", compliance: ["Oil Resistant", "Weather Resistant"], applications: ["Dock Fenders", "Bridge Bearings"] },
      { name: "Silicone FDA High-Temp Sheet", tempRange: "−60°C to +230°C", compliance: ["FDA", "Thermally Stable"], applications: ["Oven Gaskets", "High-Temp Equipment Seals"] }
    ],
    applications: ["Expansion Joints", "Waterproofing", "Bearing Pads", "Isolation Pads"]
  },
  {
    id: "pharma",
    name: "Pharma & Food",
    slug: "pharma",
    description: "FDA-compliant, WRAS-approved, and food-safe rubber for sterile applications.",
    products: [
      { name: "FDA-Compliant Silicone Sheet", tempRange: "−60°C to +230°C", compliance: ["FDA 21 CFR", "USP Class VI"], applications: ["Autoclave Seals", "Sterile Processing Equipment"] },
      { name: "Potable-Water EPDM Membrane", tempRange: "−45°C to +150°C", compliance: ["WRAS BS 6920", "FDA"], applications: ["Water Treatment Gaskets", "Tank Liners"] },
      { name: "White Food-Grade NR/EPDM", tempRange: "−30°C to +100°C", compliance: ["FDA", "EC 1935/2004"], applications: ["Food Conveyor Profiles", "Dairy Equipment Seals"] }
    ],
    applications: ["Autoclave Seals", "Pump Diaphragms", "CIP Gaskets", "Tank Lining"]
  },
  {
    id: "chemical",
    name: "Chemical Industry",
    slug: "chemical",
    description: "Chemical-resistant elastomers rated for aggressive acids, alkalis, and solvents.",
    products: [
      { name: "Viton® FKM Sheet — Chemical Grade", tempRange: "−20°C to +200°C", compliance: ["Chemical Resistant", "ASTM D2000"], applications: ["Chemical Storage Tank Lining", "Acid-Resistant Gaskets"] },
      { name: "EPDM Chemical-Resistant Sheet", tempRange: "−45°C to +150°C", compliance: ["Ozone Resistant", "Alkali Resistant"], applications: ["Alkali Service Seals", "Water Treatment"] },
      { name: "Butyl (IIR) Acid-Service Sheet", tempRange: "−45°C to +120°C", compliance: ["Gas Impermeable", "Acid Resistant"], applications: ["Acid Vessel Lining", "Fume Hoods"] },
      { name: "PTFE-Coated Rubber Sheet", tempRange: "−60°C to +200°C", compliance: ["Chemical Inert", "FDA"], applications: ["Ultra-aggressive Chemical Service", "Pharmaceutical Process Equipment"] }
    ],
    applications: ["Tank Lining", "Acid-Resistant Gaskets", "Alkali Service", "Fume Hood Seals"]
  },
  {
    id: "industrial",
    name: "Industrial (General)",
    slug: "industrial",
    description: "Bestselling general-purpose grades for across-the-board industrial sealing and lining.",
    products: [
      { name: "Natural Rubber (NR) Sheet — General Purpose", tempRange: "−55°C to +80°C", compliance: ["High Tensile", "Abrasion Resistant"], applications: ["Machine Mounts", "Gaskets", "Matting"] },
      { name: "SBR Rubber Sheet — Economy Grade", tempRange: "−50°C to +100°C", compliance: ["General Purpose", "Cost-Effective"], applications: ["Flooring", "Gaskets", "Anti-Vibration Pads"] },
      { name: "Neoprene (CR) Sheet — Standard Grade", tempRange: "−35°C to +120°C", compliance: ["Oil Resistant", "Weather Resistant"], applications: ["Conveyor Seals", "Protective Covers", "Weather Strips"] },
      { name: "NBR General Industrial Sheet", tempRange: "−35°C to +120°C", compliance: ["Oil Resistant", "ASTM D2000"], applications: ["Industrial Gaskets", "Oil-resistant Pads", "Sealing Applications"] }
    ],
    applications: ["Machine Mounts", "General Gaskets", "Flooring", "Anti-Vibration Pads"]
  },
  {
    id: "construction",
    name: "Construction",
    slug: "construction",
    description: "Durable waterproofing, expansion joint, and structural rubber for civil works.",
    products: [
      { name: "EPDM Waterproof Roofing Membrane", tempRange: "−45°C to +150°C", compliance: ["UV Resistant", "Ozone Resistant", "ASTM D4637"], applications: ["Flat Roof Waterproofing", "Pond Liners"] },
      { name: "Natural Rubber Bearing Pad", tempRange: "−55°C to +80°C", compliance: ["IRC:83", "BS 5400"], applications: ["Bridge Bearings", "Structural Isolation Pads"] },
      { name: "Neoprene Expansion Joint Sheet", tempRange: "−35°C to +120°C", compliance: ["Weather Resistant"], applications: ["Road Expansion Joints", "Building Movement Joints"] },
      { name: "SBR Granule / Crumb Rubber Sheet", tempRange: "−50°C to +80°C", compliance: ["Recycled Content", "Anti-slip"], applications: ["Playground Safety Flooring", "Sports Track Base"] }
    ],
    applications: ["Waterproofing", "Expansion Joints", "Bridge Bearings", "Flooring"]
  },
  {
    id: "radiation",
    name: "Radiation Shielding",
    slug: "radiation",
    externalUrl: "https://www.radiationshielding.in/",
    description: "BARC-collaborated neutron and gamma shielding compounds and sheets.",
    products: [
      { name: "Self-Extinguishing Flexible Boron Sheet", tempRange: "−20°C to +80°C", compliance: ["BARC", "Self-Extinguishing"], applications: ["Nuclear Reactors", "Spent Fuel Storage"] },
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
