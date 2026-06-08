export interface ProductItem {
  id: string;
  name: string;
  industryId: string;
  industryName: string;
  tempRange: string;
  thickness: string;
  hardness?: string;
  resistance: string;
  compliance: string[];
  applications: string;
  hasPdf?: boolean;
}

export const allProducts: ProductItem[] = [
  // Automotive
  { id: "viton-fkm", name: "VITON® / FKM Rubber Sheet", industryId: "automotive", industryName: "Automotive OEMs", tempRange: "−20°C to +230°C", thickness: "0.5–10mm", hardness: "40–80 Shore A", resistance: "Fuel, Oil, Chemicals, Acids", compliance: ["ASTM D2000", "RoHS"], applications: "Engine gaskets, fuel seals, hydraulic system components, intake manifold gaskets", hasPdf: true },
  { id: "butyl-iir", name: "Butyl (IIR) Rubber Sheet", industryId: "automotive", industryName: "Automotive OEMs", tempRange: "−45°C to +120°C", thickness: "1–25mm", hardness: "40–70 Shore A", resistance: "Gas impermeable, Ozone, Acids", compliance: ["RoHS", "General Grade"], applications: "Fuel bladders, vibration dampers, acoustic dampening pads, tire inner liners" },
  { id: "nbr-oil-grade", name: "NBR Oil & Fuel Service Sheet", industryId: "automotive", industryName: "Automotive OEMs", tempRange: "−35°C to +120°C", thickness: "1–50mm", hardness: "40–80 Shore A", resistance: "Oil, Petroleum, Fuel", compliance: ["ASTM D2000"], applications: "Engine gaskets, oil pan seals, fuel system components, carburettor seals", hasPdf: true },

  // Railways
  { id: "anti-static-neoprene", name: "Anti-Static Neoprene Sheet", industryId: "railways", industryName: "Metro & Railways", tempRange: "−35°C to +90°C", thickness: "1–25mm", hardness: "50–70 Shore A", resistance: "Anti-static, Flame resistant, Ozone", compliance: ["EN 45545", "Anti-Static Grade"], applications: "Cable trays, switchboard mats, battery box insulation" },
  { id: "fire-retardant-neoprene", name: "Fire-Retardant Sheet (Neoprene / Boron-Flex)", industryId: "railways", industryName: "Metro & Railways", tempRange: "−20°C to +100°C", thickness: "2–20mm", hardness: "50–70 Shore A", resistance: "Fire retardant, Self-extinguishing", compliance: ["BS 6853", "EN 45545"], applications: "Platform seals, coach interiors, driver cab lining", hasPdf: true },
  { id: "electrical-insulation-mats", name: "Electrical Insulation Mats", industryId: "railways", industryName: "Metro & Railways", tempRange: "−10°C to +55°C", thickness: "3–12mm", hardness: "60–80 Shore A", resistance: "Electrical insulation, High voltage", compliance: ["IS 15652 Class 0–4", "1kV–36kV"], applications: "Switchgear rooms, substations, transformer bays", hasPdf: true },
  { id: "epdm-platform-seal", name: "EPDM Platform Seal / Profile", industryId: "railways", industryName: "Metro & Railways", tempRange: "−45°C to +150°C", thickness: "Custom profile", hardness: "40–70 Shore A", resistance: "Weather, Ozone, UV", compliance: ["UV Resistant", "Ozone Resistant"], applications: "Platform gap seals, carriage door profiles, weather strips" },

  // Aerospace
  { id: "fkm-aero", name: "FKM (Viton®) Aerospace Grade Sheet", industryId: "aerospace", industryName: "Aerospace & Defence", tempRange: "−20°C to +230°C", thickness: "0.5–10mm", hardness: "60–80 Shore A", resistance: "Fuel, Hydraulic fluids, Chemicals", compliance: ["Aero Grade", "ASTM D2000"], applications: "Fuel pump seals, hydraulic system gaskets, aircraft engine seals", hasPdf: true },
  { id: "csm-hypalon", name: "CSM (Hypalon®) Sheet", industryId: "aerospace", industryName: "Aerospace & Defence", tempRange: "−40°C to +120°C", thickness: "1–10mm", hardness: "50–70 Shore A", resistance: "Chemical, Ozone, UV, Weathering", compliance: ["Chemical Resistant", "MIL-spec"], applications: "Radome seals, cable sheathing, outdoor protective covers" },
  { id: "boron-sheet-aero", name: "Self-Extinguishing Boron Sheet", industryId: "aerospace", industryName: "Aerospace & Defence", tempRange: "−20°C to +80°C", thickness: "2–50mm", hardness: "40–70 Shore A", resistance: "Neutron shielding, Self-extinguishing", compliance: ["BARC", "Self-Extinguishing"], applications: "Control rod shielding, BARC applications, radiation protection panels", hasPdf: true },

  // Mining
  { id: "skirt-board-nr-sbr", name: "Skirt-Board NR/SBR Sheet", industryId: "mining", industryName: "Mining & Cement", tempRange: "−50°C to +80°C", thickness: "10–50mm", hardness: "55–70 Shore A", resistance: "Abrasion, Tear, Impact", compliance: ["DIN 53516", "Abrasion Grade"], applications: "Conveyor belt skirt seals, hopper liners, impact pads", hasPdf: true },
  { id: "chute-lining", name: "Chute-Lining Extra Abrasion Grade", industryId: "mining", industryName: "Mining & Cement", tempRange: "−10°C to +80°C", thickness: "6–50mm", hardness: "60–75 Shore A", resistance: "High abrasion, Impact, Tear", compliance: ["DIN 53516", "High Abrasion"], applications: "Material chute liners, transfer point protection, bucket liners" },
  { id: "shot-blasting", name: "Shot-Blasting Rubber Sheet", industryId: "mining", industryName: "Mining & Cement", tempRange: "−10°C to +60°C", thickness: "6–25mm", hardness: "60–75 Shore A", resistance: "Impact, Abrasion, Tear", compliance: ["Impact Resistant", "Tear Resistant"], applications: "Shot blast cabinet liners, blast protection screens, wear liners" },

  // Oil & Gas
  { id: "nbr-buna-n", name: "NBR 100% Buna-N Sheet", industryId: "oil-gas", industryName: "Oil & Gas", tempRange: "−35°C to +120°C", thickness: "1–50mm", hardness: "40–80 Shore A", resistance: "Oil, Petroleum, Natural Gas", compliance: ["Oil Resistant", "ASTM D2000"], applications: "Pump seals, valve packing, pipeline gaskets, flange seals", hasPdf: true },
  { id: "viton-coated-fabric", name: "Viton® FKM Rubberised Coated Fabric", industryId: "oil-gas", industryName: "Oil & Gas", tempRange: "−20°C to +200°C", thickness: "0.5–3mm (fabric-reinforced)", hardness: "Custom", resistance: "Chemical, Oil, High temperature", compliance: ["Chemical Resistant", "Flexible"], applications: "Flexible joint covers, chemical-resistant curtains, protective wraps" },
  { id: "nbr-nylon-diaphragm", name: "Fabric-Insert Diaphragm (NBR/Nylon)", industryId: "oil-gas", industryName: "Oil & Gas", tempRange: "−20°C to +100°C", thickness: "3–8mm (reinforced)", hardness: "50–70 Shore A", resistance: "High pressure, Oil resistant", compliance: ["Reinforced Grade", "High Pressure"], applications: "Control valve diaphragms, pump diaphragms, actuator membranes" },
  { id: "silicone-oil-gas", name: "Silicone Rubber Sheet", industryId: "oil-gas", industryName: "Oil & Gas", tempRange: "−60°C to +230°C", thickness: "0.5–50mm", hardness: "30–80 Shore A", resistance: "High temperature, Chemical", compliance: ["FDA", "High Temp Grade"], applications: "High-temp gaskets, oven seals, steam-service gaskets" },

  // Engineering
  { id: "nr-sbr-commercial", name: "Commercial NR/SBR Blend Sheet", industryId: "engineering", industryName: "Engineering & EPCs", tempRange: "−20°C to +70°C", thickness: "1–50mm", hardness: "40–80 Shore A", resistance: "Abrasion, Tear, General purpose", compliance: ["General Purpose", "Abrasion Resistant"], applications: "Gaskets, packing, anti-vibration mounts, bearing pads", hasPdf: true },
  { id: "epdm-membrane", name: "EPDM Waterproof Membrane", industryId: "engineering", industryName: "Engineering & EPCs", tempRange: "−45°C to +150°C", thickness: "0.8–25mm", hardness: "40–70 Shore A", resistance: "Weather, Ozone, UV, Water", compliance: ["UV Resistant", "Ozone Resistant", "ASTM D4637"], applications: "Roofing membranes, expansion joint seals, waterproofing applications", hasPdf: true },
  { id: "neoprene-engineering", name: "Chloroprene (Neoprene) Sheet", industryId: "engineering", industryName: "Engineering & EPCs", tempRange: "−35°C to +120°C", thickness: "1–50mm", hardness: "40–80 Shore A", resistance: "Oil, Ozone, Weather, Moderate chemicals", compliance: ["Weather Resistant", "General Grade"], applications: "Expansion joints, dock fenders, bridge bearings, conveyor seals" },
  { id: "silicone-fda-engineering", name: "Silicone FDA High-Temp Sheet", industryId: "engineering", industryName: "Engineering & EPCs", tempRange: "−60°C to +230°C", thickness: "0.5–50mm", hardness: "30–80 Shore A", resistance: "High temperature, FDA", compliance: ["FDA 21 CFR", "High Temp"], applications: "Oven gaskets, high-temp equipment seals, food processing equipment" },

  // Pharma
  { id: "fda-silicone", name: "FDA-Compliant Silicone Sheet", industryId: "pharma", industryName: "Pharma & Food", tempRange: "−60°C to +230°C", thickness: "0.5–50mm", hardness: "30–80 Shore A", resistance: "High temperature, Steam, Ozone", compliance: ["FDA 21 CFR 177.2600", "USP Class VI", "WRAS"], applications: "Autoclave seals, pump diaphragms, sterile processing equipment, cleanroom gaskets", hasPdf: true },
  { id: "potable-epdm", name: "Potable-Water EPDM Membrane", industryId: "pharma", industryName: "Pharma & Food", tempRange: "−45°C to +150°C", thickness: "0.8–25mm", hardness: "40–70 Shore A", resistance: "Water, Ozone, UV", compliance: ["WRAS BS 6920", "FDA", "EU 10/2011"], applications: "Water treatment gaskets, CIP system seals, tank liners, potable water fittings", hasPdf: true },
  { id: "food-grade-nr-epdm", name: "White Food-Grade NR/EPDM Sheet", industryId: "pharma", industryName: "Pharma & Food", tempRange: "−30°C to +100°C", thickness: "1–25mm", hardness: "40–70 Shore A", resistance: "Food-safe, Ozone", compliance: ["FDA", "EC 1935/2004", "Food Grade"], applications: "Food conveyor profiles, dairy equipment seals, fruit processing gaskets" },

  // Chemical
  { id: "viton-chemical", name: "VITON® FKM — Chemical Grade Sheet", industryId: "chemical", industryName: "Chemical Industry", tempRange: "−20°C to +200°C", thickness: "1–10mm", hardness: "60–80 Shore A", resistance: "Acids, Solvents, Hydrocarbons, High temp", compliance: ["Chemical Grade", "ASTM D2000"], applications: "Chemical storage tank lining, acid-resistant gaskets, process vessel seals", hasPdf: true },
  { id: "epdm-chemical", name: "EPDM Chemical-Resistant Sheet", industryId: "chemical", industryName: "Chemical Industry", tempRange: "−45°C to +150°C", thickness: "1–25mm", hardness: "40–70 Shore A", resistance: "Alkalis, Ketones, Ozone, Water", compliance: ["Alkali Resistant", "UV Resistant"], applications: "Alkali service seals, water treatment, chemical pipeline gaskets" },
  { id: "butyl-acid", name: "Butyl (IIR) Acid-Service Sheet", industryId: "chemical", industryName: "Chemical Industry", tempRange: "−45°C to +120°C", thickness: "1–25mm", hardness: "40–70 Shore A", resistance: "Dilute acids, Gas impermeable, Ozone", compliance: ["Acid Resistant", "Gas Impermeable"], applications: "Acid vessel lining, fume hoods, chemical process gaskets" },

  // Industrial
  { id: "nr-general", name: "Natural Rubber (NR) General Purpose Sheet", industryId: "industrial", industryName: "Industrial (General)", tempRange: "−55°C to +80°C", thickness: "1–50mm", hardness: "40–80 Shore A", resistance: "Abrasion, Tear, Impact", compliance: ["High Tensile", "General Grade"], applications: "Machine mounts, workshop matting, anti-vibration pads, general gaskets", hasPdf: true },
  { id: "sbr-economy", name: "SBR Economy Grade Sheet", industryId: "industrial", industryName: "Industrial (General)", tempRange: "−50°C to +100°C", thickness: "1–50mm", hardness: "40–80 Shore A", resistance: "Abrasion, General purpose", compliance: ["General Purpose", "Cost-Effective"], applications: "Floor mats, gaskets, conveyor sealing, anti-vibration applications" },
  { id: "neoprene-standard", name: "Neoprene Standard Grade Sheet", industryId: "industrial", industryName: "Industrial (General)", tempRange: "−35°C to +120°C", thickness: "1–50mm", hardness: "40–80 Shore A", resistance: "Oil, Ozone, Weather", compliance: ["Weather Resistant", "General Grade"], applications: "Conveyor seals, protective covers, weather strips, general industrial sealing" },

  // Construction
  { id: "epdm-roofing", name: "EPDM Waterproof Roofing Membrane", industryId: "construction", industryName: "Construction", tempRange: "−45°C to +150°C", thickness: "0.8–3mm", hardness: "40–60 Shore A", resistance: "UV, Ozone, Water, Weather", compliance: ["ASTM D4637", "UV Resistant"], applications: "Flat roof waterproofing, pond liners, plaza deck waterproofing", hasPdf: true },
  { id: "nr-bearing-pad", name: "Natural Rubber Structural Bearing Pad", industryId: "construction", industryName: "Construction", tempRange: "−55°C to +80°C", thickness: "10–75mm (laminated)", hardness: "55–70 Shore A", resistance: "Compression, Shear, Impact", compliance: ["IRC:83", "BS 5400", "AASHTO"], applications: "Bridge bearings, structural isolation pads, building movement pads", hasPdf: true },
  { id: "neoprene-expansion", name: "Neoprene Expansion Joint Sheet", industryId: "construction", industryName: "Construction", tempRange: "−35°C to +120°C", thickness: "3–25mm", hardness: "50–70 Shore A", resistance: "Weather, Ozone, UV", compliance: ["Weather Resistant", "General Grade"], applications: "Road expansion joints, building movement joints, structural joints" },
];

export const products = [
  {
    id: "viton-fkm",
    name: "VITON® / FKM Rubber Sheet",
    tempRange: "−20°C to +230°C",
    thickness: "0.5–10mm",
    resistance: "Fuel, Oil, Chemicals, Acids",
    industriesServed: "Automotive, Aerospace, Oil & Gas",
  },
  {
    id: "nbr-oil-grade",
    name: "NBR Oil & Fuel Service Sheet",
    tempRange: "−35°C to +120°C",
    thickness: "1–50mm",
    resistance: "Oil, Petroleum, Fuel",
    industriesServed: "Oil & Gas, Automotive, Industrial",
  },
  {
    id: "epdm-membrane",
    name: "EPDM Waterproof Membrane",
    tempRange: "−45°C to +150°C",
    thickness: "0.8–25mm",
    resistance: "Ozone, UV, Weather, Water",
    industriesServed: "Engineering, Railways, Construction, Pharma",
  },
  {
    id: "boron-sheet-aero",
    name: "Self-Extinguishing Boron Sheet",
    tempRange: "−20°C to +80°C",
    thickness: "2–50mm",
    resistance: "Neutron Radiation, Flame",
    industriesServed: "Aerospace, Radiation Shielding, Defence",
  }
];
