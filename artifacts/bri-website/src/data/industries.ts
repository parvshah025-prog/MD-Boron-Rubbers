export const industries = [
  {
    id: "automotive",
    name: "Automotive OEMs",
    slug: "automotive",
    products: [
      { name: "VITON FKM", tempRange: "-20°C to +200°C", compliance: ["ASTM D2000"], applications: ["Engine Gaskets", "Fuel System"] },
      { name: "Butyl Sheet", tempRange: "-45°C to +120°C", compliance: ["RoHS"], applications: ["Vibration Dampers", "Tire Inner Liners"] },
      { name: "NBR Oil Grade", tempRange: "-35°C to +120°C", compliance: ["IS 15652"], applications: ["Oil Seals", "Intake Manifolds"] }
    ],
    applications: ["Engine Gaskets", "Fuel System", "Oil Seals", "Vibration Dampers", "Intake Manifolds"]
  },
  {
    id: "railways",
    name: "Metro & Railways",
    slug: "railways",
    products: [
      { name: "Anti-Static Neoprene", tempRange: "-35°C to +120°C", compliance: ["Fire-Retardant"], applications: ["Platform Seals"] },
      { name: "Fire-Retardant Sheet", tempRange: "-20°C to +100°C", compliance: ["EN 45545"], applications: ["Cable Trays"] },
      { name: "Electrical Insulation Mats", tempRange: "-10°C to +55°C", compliance: ["IS 15652"], applications: ["Switchboard Mats"] },
      { name: "EPDM Platform Seal", tempRange: "-45°C to +150°C", compliance: ["Ozone Resistant"], applications: ["Door Profiles"] }
    ],
    applications: ["Platform Seals", "Cable Trays", "Door Profiles", "Switchboard Mats", "Coach Interiors"]
  },
  {
    id: "aerospace",
    name: "Aerospace/Defence",
    slug: "aerospace",
    products: [
      { name: "FKM Viton", tempRange: "-20°C to +200°C", compliance: ["Aero Grade"], applications: ["Fuel Seals"] },
      { name: "CSM Hypalon", tempRange: "-40°C to +120°C", compliance: ["Chemical Resistant"], applications: ["Hydraulic Gaskets"] },
      { name: "Self-Extinguishing Boron Sheet", tempRange: "-20°C to +80°C", compliance: ["Radiation Shielding"], applications: ["Radome Seals", "Shielding Panels"] }
    ],
    applications: ["Fuel Seals", "Hydraulic Gaskets", "Radome Seals", "Shielding Panels"]
  },
  {
    id: "mining",
    name: "Mining & Cement",
    slug: "mining",
    products: [
      { name: "Skirt-Board NR/SBR", tempRange: "-50°C to +80°C", compliance: ["Abrasion Resistant"], applications: ["Conveyor Skirts"] },
      { name: "Chute-Lining Extra Abrasion", tempRange: "-50°C to +80°C", compliance: ["High Impact"], applications: ["Chute Liners"] },
      { name: "Shot-Blasting Sheet", tempRange: "-40°C to +70°C", compliance: ["Tear Resistant"], applications: ["Hopper Liners", "Blast Protection"] }
    ],
    applications: ["Conveyor Skirts", "Chute Liners", "Hopper Liners", "Blast Protection"]
  },
  {
    id: "oil-gas",
    name: "Oil & Gas",
    slug: "oil-gas",
    products: [
      { name: "NBR 100% Buna-N", tempRange: "-35°C to +120°C", compliance: ["Oil Resistant"], applications: ["Pump Seals"] },
      { name: "Viton FKM Coated Fabric", tempRange: "-20°C to +200°C", compliance: ["Chemical Resistant"], applications: ["Pipeline Gaskets"] },
      { name: "Fabric-Insert Diaphragm NBR/Nylon", tempRange: "-30°C to +100°C", compliance: ["High Pressure"], applications: ["Valve Packing"] },
      { name: "Silicone Sheet", tempRange: "-60°C to +230°C", compliance: ["High Temp"], applications: ["Diaphragms"] }
    ],
    applications: ["Pump Seals", "Pipeline Gaskets", "Valve Packing", "Diaphragms"]
  },
  {
    id: "engineering",
    name: "Engineering & EPCs",
    slug: "engineering",
    products: [
      { name: "Commercial NR/SBR", tempRange: "-50°C to +80°C", compliance: ["General Purpose"], applications: ["Expansion Joints"] },
      { name: "EPDM Waterproof Membrane", tempRange: "-45°C to +150°C", compliance: ["UV Resistant"], applications: ["Waterproofing"] },
      { name: "Chloroprene Neoprene", tempRange: "-35°C to +120°C", compliance: ["Weather Resistant"], applications: ["Bearing Pads"] },
      { name: "Silicone FDA High-Temp", tempRange: "-60°C to +230°C", compliance: ["FDA"], applications: ["Isolation Pads"] }
    ],
    applications: ["Expansion Joints", "Waterproofing", "Bearing Pads", "Isolation Pads"]
  },
  {
    id: "pharma",
    name: "Pharma & Food",
    slug: "pharma",
    products: [
      { name: "FDA Silicone Sheet", tempRange: "-60°C to +230°C", compliance: ["FDA Grade"], applications: ["Autoclave Seals"] },
      { name: "Potable-Water EPDM", tempRange: "-45°C to +150°C", compliance: ["WRAS"], applications: ["Pump Diaphragms"] },
      { name: "White Food-Grade NR/EPDM", tempRange: "-45°C to +120°C", compliance: ["Food Grade"], applications: ["CIP Gaskets", "Tank Lining"] }
    ],
    applications: ["Autoclave Seals", "Pump Diaphragms", "CIP Gaskets", "Tank Lining"]
  },
  {
    id: "radiation",
    name: "Radiation Shielding",
    slug: "radiation",
    products: [
      { name: "Self-Extinguishing Boron Sheet", tempRange: "-20°C to +80°C", compliance: ["BARC"], applications: ["Nuclear Shielding"] },
      { name: "Lead Rubber Sheet", tempRange: "-20°C to +70°C", compliance: ["X-Ray Shielding"], applications: ["X-Ray Rooms"] },
      { name: "Boron Polyethylene", tempRange: "-40°C to +90°C", compliance: ["Neutron Shielding"], applications: ["NDT"] },
      { name: "Pure Polyethylene Shielding", tempRange: "-40°C to +90°C", compliance: ["High Density"], applications: ["Reactor Walls"] }
    ],
    applications: ["Nuclear Shielding", "X-Ray Rooms", "NDT", "Reactor Walls"]
  }
];
