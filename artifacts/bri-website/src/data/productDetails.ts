export interface SpecTable {
  title: string;
  columns: string[];
  rows: string[][];
}

export interface FAQ {
  q: string;
  a: string;
}

export interface ProductDetail {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  breadcrumbName: string;
  h1: string;
  heroSubheadline: string;
  overview: string;
  keyBenefits: string[];
  specTables: SpecTable[];
  applications: string[];
  certifications: string[];
  faqs: FAQ[];
  relatedProducts: string[];
}

export const productDetails: Record<string, ProductDetail> = {
  "nbr-oil-fuel-service-sheet-automotive": {
    slug: "nbr-oil-fuel-service-sheet-automotive",
    seoTitle: "NBR Oil & Fuel Service Rubber Sheet | Automotive OEM Grade",
    metaDescription: "AutoSeal Pro™ NBR oil & fuel service rubber sheets for automotive OEMs. −35°C to +120°C, 1–50mm, ASTM D2000 compliant. Engine gaskets, oil seals, fuel system components.",
    breadcrumbName: "NBR Oil & Fuel Service Sheet",
    h1: "NBR Oil & Fuel Service Rubber Sheets for Automotive OEM Applications",
    heroSubheadline: "AutoSeal Pro™ nitrile rubber sheets deliver reliable oil, petroleum and fuel resistance across engine, fuel-system and driveline sealing applications.",
    overview: "AutoSeal Pro™ is a nitrile (NBR) rubber sheet range engineered for automotive OEM sealing applications where consistent oil, petroleum and fuel resistance is critical. Available across a 40–80 Shore A hardness spread and 1–50mm thickness range, the compound is formulated to ASTM D2000 classification and maintains dependable sealing performance from −35°C to +120°C — covering everything from cold-climate cranking to sustained under-bonnet operating temperatures.",
    keyBenefits: [
      "Wide 40–80 Shore A hardness range for gaskets through to structural seals",
      "Reliable oil, petroleum and fuel resistance across the full temperature range",
      "ASTM D2000 classified for OEM specification compatibility",
      "Available in thicknesses from 1mm to 50mm for gaskets through to thick industrial pads",
      "Consistent batch-to-batch compounding for high-volume OEM supply programs",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer", "Nitrile Butadiene Rubber (NBR)"],
          ["Hardness", "40–80 Shore A"],
          ["Temperature Range", "−35°C to +120°C"],
          ["Thickness Range", "1–50mm"],
          ["Key Resistance", "Oil, petroleum, fuel"],
          ["Standard Compliance", "ASTM D2000"],
        ],
      },
    ],
    applications: [
      "Engine gaskets and oil pan seals",
      "Fuel system components and carburettor seals",
      "Hydraulic system seals and hose linings",
      "General oil/fuel-contact automotive sealing",
    ],
    certifications: ["ASTM D2000", "ISO 9001:2015 certified manufacturing with full lot traceability"],
    faqs: [
      { q: "What temperature range does AutoSeal Pro™ handle?", a: "−35°C to +120°C, suitable for most under-bonnet and driveline sealing applications." },
      { q: "What hardness options are available?", a: "40 to 80 Shore A, allowing selection of the correct compression set for gaskets, seals and structural pads." },
      { q: "Which standard does this sheet comply with?", a: "ASTM D2000, the standard classification system for automotive rubber materials." },
      { q: "What thickness range is available?", a: "1mm to 50mm, covering thin gaskets through to thick sealing pads." },
    ],
    relatedProducts: ["fkm-viton-thermomax-elite-automotive", "silicone-automotive-ev-flexitemp-master"],
  },

  "fkm-viton-thermomax-elite-automotive": {
    slug: "fkm-viton-thermomax-elite-automotive",
    seoTitle: "FKM/Viton® High-Temperature Rubber Sheet | Automotive OEM",
    metaDescription: "ThermoMax Elite™ FKM/Viton rubber sheets for automotive — −20°C to +230°C, ASTM D2000/SAE J200. Turbocharger seals, EGR gaskets, high-heat engine components.",
    breadcrumbName: "FKM/Viton® High-Temperature Sheet",
    h1: "FKM/Viton® High-Temperature Rubber Sheets for Automotive OEM Applications",
    heroSubheadline: "ThermoMax Elite™ fluoroelastomer sheets hold their sealing integrity in the hottest zones of the modern engine bay — turbochargers, EGR systems and exhaust-adjacent components.",
    overview: "ThermoMax Elite™ is a premium FKM/Viton® fluoroelastomer sheet range formulated for automotive applications where standard NBR or EPDM compounds cannot survive sustained high-temperature exposure. Operating continuously from −20°C to +230°C, the 60–80 Shore A compound resists fuel, hydraulic fluids and aggressive under-bonnet chemicals while meeting ASTM D2000 and SAE J200 classification requirements.",
    keyBenefits: [
      "Continuous service to +230°C — far beyond NBR or EPDM capability",
      "Superior resistance to fuel, hydraulic fluids and aggressive chemicals",
      "ASTM D2000 and SAE J200 classified for OEM specification",
      "60–80 Shore A hardness range for gaskets and structural seals",
      "Available from 0.5mm to 10mm thickness for precision gasket cutting",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer", "Fluoroelastomer (FKM/Viton®)"],
          ["Hardness", "60–80 Shore A"],
          ["Temperature Range", "−20°C to +230°C"],
          ["Thickness Range", "0.5–10mm"],
          ["Key Resistance", "Fuel, hydraulic fluids, aggressive chemicals, high heat"],
          ["Standard Compliance", "ASTM D2000, SAE J200"],
        ],
      },
    ],
    applications: [
      "Turbocharger seals",
      "EGR (exhaust gas recirculation) system gaskets",
      "High-temperature engine bay gaskets",
      "Fuel and hydraulic system seals in high-heat zones",
    ],
    certifications: ["ASTM D2000", "SAE J200", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "How hot can ThermoMax Elite™ operate?", a: "Continuously to +230°C, making it suitable for turbocharger and EGR sealing zones where NBR and EPDM fail." },
      { q: "Does it resist automotive fuels and hydraulic fluids?", a: "Yes — the FKM/Viton® compound is formulated for superior fuel and hydraulic fluid resistance." },
      { q: "Which standards does this sheet meet?", a: "ASTM D2000 and SAE J200 automotive rubber classification standards." },
      { q: "What thickness options are available?", a: "0.5mm to 10mm, suited to precision-cut engine bay gaskets." },
    ],
    relatedProducts: ["nbr-oil-fuel-service-sheet-automotive", "fkm-viton-aeroflex-milspec-aerospace"],
  },

  "silicone-automotive-ev-flexitemp-master": {
    slug: "silicone-automotive-ev-flexitemp-master",
    seoTitle: "Silicone Automotive & EV Rubber Sheet | FlexiTemp Master™",
    metaDescription: "FlexiTemp Master™ silicone sheet for automotive & EV applications. −60°C to +230°C, ASTM D2000/RoHS. EV battery sealing, thermal barriers, e-motor insulation.",
    breadcrumbName: "Silicone Automotive/EV Sheet",
    h1: "Silicone Automotive & EV Rubber Sheets for Battery, Thermal & Electrical Sealing",
    heroSubheadline: "FlexiTemp Master™ silicone sheets combine an extreme operating temperature range with electrical insulation and weathering resistance — purpose-suited to the demands of EV battery and thermal management systems.",
    overview: "FlexiTemp Master™ is a silicone rubber sheet range engineered for modern automotive and electric-vehicle applications spanning EV battery pack sealing, thermal barriers and e-motor insulation. The compound operates across the widest temperature envelope in BRI's automotive range — −60°C to +230°C — while providing excellent ozone, weathering and electrical insulation performance across a 30–80 Shore A hardness spread and thicknesses from 0.5mm to 25mm.",
    keyBenefits: [
      "Widest automotive temperature range: −60°C to +230°C",
      "Electrical insulation performance suited to EV battery and e-motor applications",
      "Excellent ozone and weathering resistance for exterior/under-body components",
      "30–80 Shore A hardness range for gaskets through structural seals",
      "RoHS compliant for EV and electronics-adjacent applications",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer", "Silicone Rubber (VMQ)"],
          ["Hardness", "30–80 Shore A"],
          ["Temperature Range", "−60°C to +230°C"],
          ["Thickness Range", "0.5–25mm"],
          ["Key Resistance", "Extreme heat/cold, ozone, weathering, electrical insulation"],
          ["Standard Compliance", "ASTM D2000, RoHS"],
        ],
      },
    ],
    applications: [
      "EV battery pack sealing",
      "Thermal barriers and heat shields",
      "Under-hood gaskets exposed to extreme temperature swings",
      "E-motor and electrical component insulation",
    ],
    certifications: ["ASTM D2000", "RoHS", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What temperature range does FlexiTemp Master™ cover?", a: "−60°C to +230°C, the widest range in BRI's automotive sheet portfolio." },
      { q: "Is it suitable for EV battery sealing?", a: "Yes — the compound's electrical insulation and thermal stability are purpose-suited to EV battery pack and e-motor sealing." },
      { q: "Is it RoHS compliant?", a: "Yes, suitable for automotive and electronics-adjacent applications requiring RoHS compliance." },
      { q: "What thicknesses are available?", a: "0.5mm to 25mm across a 30–80 Shore A hardness range." },
    ],
    relatedProducts: ["fkm-viton-thermomax-elite-automotive", "anti-static-esd-silicone-sheet-railway"],
  },

  "fire-retardant-railway-rubber-sheet-en45545": {
    slug: "fire-retardant-railway-rubber-sheet-en45545",
    seoTitle: "EN 45545-2 Fire-Retardant Railway Rubber Sheet — EPDM, Silicone & Neoprene",
    metaDescription: "RailGuard™ EN 45545-2 certified fire-retardant rubber sheets for metro & railway. EPDM, Silicone (UL94 V-0) & Neoprene series — HL1/HL2/HL3, halogen-free, −60°C to +200°C.",
    breadcrumbName: "Fire-Retardant Railway Sheet",
    h1: "Fire-Retardant Rubber Sheet for Railways — EN 45545-2 Certified (All Hazard Levels)",
    heroSubheadline: "RailGuard™ is the only BRI sheet range certified across EN 45545-2 HL1, HL2 and HL3 — delivering self-extinguishing, low-smoke, low-toxicity protection for passengers and crew in enclosed railway environments.",
    overview: "RailGuard™ is a proprietary halogen-free elastomeric compound range developed specifically to exceed EN 45545-2, the European railway fire safety standard — the most demanding fire-safety framework applied to railway rolling stock. The line covers all three hazard levels (HL1, HL2 and HL3) and is available in three series: EPDM Series (70±5 Shore A, ≥12 MPa tensile, ≥350% elongation, −50°C to +150°C) with excellent ozone resistance; Silicone Series (40–80 Shore A, ≥8 MPa tensile, ≥300% elongation, −60°C to +200°C) with UL 94 V-0 rating; and Neoprene Series (65–75 Shore A, ≥10 MPa tensile, ≥300% elongation, −40°C to +125°C) with self-extinguishing performance in under 5 seconds. Interior applications (R22) meet flame spread ≤150mm/60s, peak heat release ≤90kW/m², total heat release ≤15MJ/m², smoke production ≤300 m²/m² and toxicity index CIT ≥ 1.2.",
    keyBenefits: [
      "Full EN 45545-2 compliance across all hazard levels: HL1, HL2 and HL3",
      "Halogen-free formulation — minimal toxic gas in enclosed railway environments",
      "Three series (EPDM, Silicone, Neoprene) covering interior, exterior and cable-protection applications",
      "Self-extinguishing Neoprene series: extinguishes in under 5 seconds",
      "Silicone series carries additional UL 94 V-0 rating",
    ],
    specTables: [
      {
        title: "EN 45545-2 Compliance Matrix (Interior R22)",
        columns: ["Property", "Limit"],
        rows: [
          ["Flame Spread (max)", "≤150mm/60s"],
          ["Peak Heat Release (max)", "≤90kW/m²"],
          ["Total Heat Release (max)", "≤15MJ/m²"],
          ["Smoke Production (max)", "≤300 m²/m²"],
          ["Toxicity Index", "CIT ≥ 1.2"],
        ],
      },
      {
        title: "Material Grade Options",
        columns: ["Series", "Shore Hardness", "Tensile Strength", "Elongation", "Temperature Range", "Special Properties"],
        rows: [
          ["EPDM Series", "70 ± 5 Shore A", "≥12 MPa", "≥350%", "−50°C to +150°C", "Excellent ozone resistance (ASTM D1149 Class 1)"],
          ["Silicone Series", "40–80 Shore A", "≥8 MPa", "≥300%", "−60°C to +200°C", "UL 94 V-0; compression set ≤25%"],
          ["Neoprene Series", "65–75 Shore A", "≥10 MPa", "≥300%", "−40°C to +125°C", "Self-extinguishing in 5 seconds; excellent oil resistance"],
        ],
      },
    ],
    applications: [
      "Interior passenger-compartment lining, cable-run protection and control-panel sealing (R22)",
      "Exterior body and undercarriage sealing and boot seals (R23)",
      "Technical-area and equipment-bay fire-retardant barriers",
      "HVAC ducting seals on rolling stock",
      "Underground tunnel cable-protection systems",
    ],
    certifications: ["EN 45545-2 — all hazard levels (HL1, HL2, HL3)", "UL 94 V-0 (Silicone series)", "ASTM D1149 Class 1 ozone resistance (EPDM series)", "Halogen-free formulations throughout", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "Which EN 45545-2 hazard levels does RailGuard™ cover?", a: "All three — HL1, HL2 and HL3 — covering passenger trains through to the most demanding underground metro applications." },
      { q: "Is this rubber sheet halogen-free?", a: "Yes. All RailGuard™ series use halogen-free formulations to minimise toxic gas generation in enclosed tunnel and cabin environments." },
      { q: "What is the temperature range of the Silicone series?", a: "−60°C to +200°C, the widest of the three series — suited for heat-intensive technical areas and equipment bays." },
      { q: "How quickly does the Neoprene series self-extinguish?", a: "The Neoprene series self-extinguishes in under 5 seconds, with excellent oil resistance alongside fire safety." },
    ],
    relatedProducts: ["electrical-insulation-mat-railway-metro-is15652", "anti-static-esd-silicone-sheet-railway", "csm-hypalon-thermalguard-pro-aerospace"],
  },

  "electrical-insulation-mat-railway-metro-is15652": {
    slug: "electrical-insulation-mat-railway-metro-is15652",
    seoTitle: "Electrical Insulation Mat for Railways & Metros — IS 15652 / IEC 61111",
    metaDescription: "MetroShield™ railway electrical insulation mats — IS 15652:2006, IEC 61111, ASTM D178. Class A (3.3kV), B (11kV), C (33kV), up to 65kV dielectric. ISI-marked per metre.",
    breadcrumbName: "Electrical Insulation Mat",
    h1: "Electrical Insulation Mats for Railway & Metro Applications — IS 15652 / IEC 61111",
    heroSubheadline: "MetroShield™ insulation mats protect operators and engineers from electrical hazards in metro substations, switchgear and distribution panels — ISI-marked on every metre, trusted by DMRC and major Indian railway projects.",
    overview: "MetroShield™ electrical insulation mats are engineered to the IS 15652:2006 standard for use in metro and mainline railway electrical environments — from low-voltage switchgear (Class A, up to 3.3kV AC) through medium-voltage substations (Class B, up to 11kV AC) to high-voltage transmission equipment (Class C, up to 33kV AC). The mats carry ISI marking on every metre, with a dielectric capability of up to 65kV, volume resistivity ≥10¹² ohm-cm and surface resistivity ≥10¹¹ ohms. Physical properties include ≥12 N/mm² tensile strength, 350% elongation at break, 70±5 Shore A hardness, specific gravity of 1.50±0.05 and ≤3% water absorption. The operating temperature range is −25°C to +70°C, with an anti-slip textured surface.",
    keyBenefits: [
      "ISI-marked on every metre — India's highest compliance assurance for electrical protection",
      "Covers Class A (3.3kV), Class B (11kV) and Class C (33kV) as per IS 15652:2006",
      "Dielectric capability up to 65kV with volume resistivity ≥10¹² ohm-cm",
      "Anti-slip textured surface with operator cushioning for long-duration use",
      "Full suite of classifications: IS 15652, IEC 61111, ASTM D178",
    ],
    specTables: [
      {
        title: "Technical Specifications (IS 15652:2006 Classification)",
        columns: ["Class", "Thickness", "Working Voltage", "Test Voltage", "Primary Applications"],
        rows: [
          ["Class A", "2.0mm ± 0.2mm", "Up to 3.3kV AC", "6kV AC (1 min)", "Low-voltage switchgear, control panels"],
          ["Class B", "2.5mm ± 0.2mm", "Up to 11kV AC", "16kV AC (1 min)", "Medium-voltage substations, distribution panels"],
          ["Class C", "3.0mm ± 0.2mm", "Up to 33kV AC", "40kV AC (1 min)", "High-voltage substations, transmission equipment"],
        ],
      },
      {
        title: "Physical & Electrical Properties (All Classes)",
        columns: ["Property", "Specification"],
        rows: [
          ["Tensile Strength", "≥12 N/mm²"],
          ["Elongation at Break", "≥350%"],
          ["Hardness (Shore A)", "70 ± 5"],
          ["Specific Gravity", "1.50 ± 0.05"],
          ["Volume Resistivity", "≥10¹² ohm-cm"],
          ["Surface Resistivity", "≥10¹¹ ohms"],
          ["Temperature Range", "−25°C to +70°C"],
          ["Water Absorption", "≤3% (24 hrs)"],
        ],
      },
    ],
    applications: [
      "Metro and mainline railway substations (all voltage classes)",
      "Switchgear rooms and control panel flooring",
      "Distribution panel and electrical enclosure protection",
      "Traction substation operator protection",
      "High-voltage maintenance areas",
    ],
    certifications: ["IS 15652:2006", "IEC 61111 (Type 1 and Type 2)", "ASTM D178 (Class 1 and Class 2)", "ISI marked on every metre", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What voltage levels does MetroShield™ insulation mat protect against?", a: "Class A up to 3.3kV, Class B up to 11kV and Class C up to 33kV, with a dielectric capability up to 65kV." },
      { q: "Is this mat ISI-marked?", a: "Yes — every metre of MetroShield™ carries ISI marking, India's highest electrical insulation compliance mark." },
      { q: "What standard governs this mat for Indian railway and metro installations?", a: "IS 15652:2006, cross-referenced with IEC 61111 and ASTM D178." },
      { q: "What is the operating temperature range?", a: "−25°C to +70°C as classified under IS 15652." },
    ],
    relatedProducts: ["fire-retardant-railway-rubber-sheet-en45545", "anti-static-esd-silicone-sheet-railway", "multi-purpose-equipment-protection-rubber-sheet", "high-voltage-silicone-insulator-housing"],
  },

  "anti-static-esd-silicone-sheet-railway": {
    slug: "anti-static-esd-silicone-sheet-railway",
    seoTitle: "Anti-Static ESD Silicone Rubber Sheet for Railways & Electronics",
    metaDescription: "StaticGuard™ anti-static silicone ESD sheet — 10⁸–10⁹ ohm surface resistivity, −60°C to +200°C, charge decay ≤2.0s. BS IEC 61340-5-1 & MIL-PRF-83528 compliant.",
    breadcrumbName: "Anti-Static Silicone Sheet",
    h1: "Anti-Static (ESD) Silicone Rubber Sheet for Smart Railway & Sensitive Electronics Environments",
    heroSubheadline: "StaticGuard™ proprietary conductive silicone technology maintains consistent static dissipation across the widest temperature range of any anti-static elastomer — protecting control systems, signalling equipment and passenger electronics in modern metro environments.",
    overview: "StaticGuard™ is a conductive silicone rubber sheet engineered for ESD control in the increasingly automated, electronics-dense environments of modern metro and smart railway systems. The proprietary compound delivers a consistent surface resistivity of 10⁸ to 10⁹ ohms (Standard Grade) or 5×10⁸ ± 50% ohms (Precision Grade), charge decay from 1,000V to 100V in under 2.0 seconds (Standard) or 1.5 seconds (Precision), and triboelectric charge below 200V. The compound operates continuously from −60°C to +200°C (peak +250°C), with dielectric strength ≥20 kV/mm. Three durometer grades — SG-40 (flexible gaskets/seals), SG-60 (general-purpose sheets) and SG-80 (structural components) — are available as smooth sheets or fabric-backed rolls from 0.5mm to 50mm.",
    keyBenefits: [
      "Consistent 10⁸–10⁹ ohm surface resistivity for precise, reliable ESD control",
      "Operates from −60°C to +200°C — far beyond carbon or NR-based anti-static alternatives",
      "Charge decay ≤2.0 seconds (Standard) / ≤1.5 seconds (Precision)",
      "Non-contaminating compound: safe for sensitive electronic enclosures and cleanrooms",
      "Full compliance with BS IEC 61340-5-1, MIL-PRF-83528, ASTM D991 and IEC 61340-2-3",
    ],
    specTables: [
      {
        title: "ESD Performance Standards",
        columns: ["Property", "Standard Grade", "Precision Grade"],
        rows: [
          ["Surface Resistivity", "10⁸ to 10⁹ ohms", "5 × 10⁸ ± 50% ohms"],
          ["Charge Decay Time", "≤2.0 seconds", "≤1.5 seconds"],
          ["Triboelectric Charge", "≤200 volts", "≤150 volts"],
        ],
      },
      {
        title: "Grade Options",
        columns: ["Series", "Shore A Hardness", "Tensile Strength", "Elongation", "Ideal Applications"],
        rows: [
          ["SG-40", "40°", "≥6.0 MPa", "≥450%", "Gaskets, seals, flexible applications"],
          ["SG-60", "60°", "≥8.0 MPa", "≥350%", "General-purpose sheets, medium duty"],
          ["SG-80", "80°", "≥10.0 MPa", "≥250%", "High-duty applications, structural components"],
        ],
      },
    ],
    applications: [
      "ESD work surface protection around signalling and control equipment",
      "Electronic enclosure gaskets and anti-static seals",
      "Passenger information system (PIS) equipment isolation",
      "CCTV and safety electronics cabinet flooring",
      "Static-safe flooring and work mats in railway maintenance depots",
    ],
    certifications: ["BS IEC 61340-5-1", "ASTM D991", "IEC 61340-2-3", "MIL-PRF-83528", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What surface resistivity does StaticGuard™ silicone sheet maintain?", a: "Standard Grade: 10⁸ to 10⁹ ohms; Precision Grade: 5×10⁸ ± 50% ohms — both measured at 23°C, 50% RH per ASTM D257." },
      { q: "What temperature range can this anti-static silicone sheet handle?", a: "−60°C to +200°C continuous, with peak capability to +250°C short-term." },
      { q: "How quickly does it dissipate charge?", a: "Standard Grade dissipates from 1,000V to 100V in ≤2.0 seconds; Precision Grade achieves ≤1.5 seconds." },
      { q: "What thickness and format options are available?", a: "Sheets (0.5–25mm) and rolls (0.5–6mm, up to 50mm custom), in smooth, textured or fabric-backed finishes." },
    ],
    relatedProducts: ["fire-retardant-railway-rubber-sheet-en45545", "electrical-insulation-mat-railway-metro-is15652", "silicone-automotive-ev-flexitemp-master"],
  },

  "fkm-viton-aeroflex-milspec-aerospace": {
    slug: "fkm-viton-aeroflex-milspec-aerospace",
    seoTitle: "FKM/Viton® Aerospace Grade Rubber Sheet | AeroFlex MilSpec™",
    metaDescription: "AeroFlex MilSpec™ FKM/Viton aerospace rubber sheets — AMS3216G, ASTM D2000. −20°C to +230°C. Fuel pump seals, hydraulic gaskets, aircraft engine seals.",
    breadcrumbName: "FKM/Viton® Aerospace Sheet",
    h1: "FKM/Viton® Aerospace-Grade Rubber Sheets for Fuel & Hydraulic Sealing",
    heroSubheadline: "AeroFlex MilSpec™ fluoroelastomer sheets deliver AMS3216G-compliant sealing performance for the most demanding aerospace fuel, hydraulic and engine environments.",
    overview: "AeroFlex MilSpec™ is a fluoroelastomer (FKM/Viton®) rubber sheet range formulated to AMS3216G aerospace specification, delivering reliable sealing performance across fuel pump seals, hydraulic system gaskets and aircraft engine seals. The compound operates from −20°C to +230°C across a 60–80 Shore A hardness range, offering excellent resistance to aviation fuels, hydraulic fluids and process chemicals, with thicknesses available from 0.5mm to 10mm.",
    keyBenefits: [
      "AMS3216G aerospace specification compliance",
      "Continuous operation from −20°C to +230°C",
      "Excellent resistance to aviation fuels, hydraulic fluids and chemicals",
      "60–80 Shore A hardness range for gaskets and structural seals",
      "Precision thickness control from 0.5mm to 10mm",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer", "Fluoroelastomer (FKM/Viton®)"],
          ["Hardness", "60–80 Shore A"],
          ["Temperature Range", "−20°C to +230°C"],
          ["Thickness Range", "0.5–10mm"],
          ["Key Resistance", "Fuel, hydraulic fluids, chemicals"],
          ["Standard Compliance", "AMS3216G, ASTM D2000"],
        ],
      },
    ],
    applications: [
      "Fuel pump seals",
      "Hydraulic system gaskets",
      "Aircraft engine seals",
      "Aerospace fuel and hydraulic line sealing",
    ],
    certifications: ["AMS3216G", "ASTM D2000", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What aerospace specification does this sheet meet?", a: "AMS3216G, in addition to ASTM D2000 classification." },
      { q: "What is the operating temperature range?", a: "−20°C to +230°C, suitable for engine-adjacent and hydraulic sealing zones." },
      { q: "What fluids does it resist?", a: "Aviation fuels, hydraulic fluids and a broad range of process chemicals." },
      { q: "What thicknesses are available?", a: "0.5mm to 10mm across a 60–80 Shore A hardness range." },
    ],
    relatedProducts: ["csm-hypalon-thermalguard-pro-aerospace", "epdm-enviroseal-supreme-aerospace", "fkm-viton-thermomax-elite-automotive"],
  },

  "csm-hypalon-thermalguard-pro-aerospace": {
    slug: "csm-hypalon-thermalguard-pro-aerospace",
    seoTitle: "CSM/Hypalon® Rubber Sheet | ThermalGuard Pro™ Aerospace Grade",
    metaDescription: "ThermalGuard Pro™ CSM/Hypalon rubber sheet for aerospace & defence. −40°C to +120°C. Radome seals, cable sheathing, outdoor protective covers.",
    breadcrumbName: "CSM/Hypalon® Sheet",
    h1: "CSM/Hypalon® Rubber Sheets for Aerospace & Defence Weathering Applications",
    heroSubheadline: "ThermalGuard Pro™ chlorosulfonated polyethylene sheets combine chemical, ozone and UV resistance for radome, cable and outdoor protective applications.",
    overview: "ThermalGuard Pro™ is a CSM (Hypalon®) rubber sheet engineered for aerospace and defence applications requiring long-term chemical, ozone, UV and weathering resistance. Operating from −40°C to +120°C across a 50–70 Shore A hardness range, the compound is supplied in 1–10mm thickness and carries MIL-spec chemical-resistance credentials.",
    keyBenefits: [
      "Excellent chemical, ozone, UV and weathering resistance",
      "Operating range of −40°C to +120°C for exterior aerospace applications",
      "50–70 Shore A hardness for sheathing and seal applications",
      "MIL-spec chemical resistance credentials",
      "Available in 1–10mm thickness",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer", "Chlorosulfonated Polyethylene (CSM/Hypalon®)"],
          ["Hardness", "50–70 Shore A"],
          ["Temperature Range", "−40°C to +120°C"],
          ["Thickness Range", "1–10mm"],
          ["Key Resistance", "Chemical, ozone, UV, weathering"],
          ["Standard Compliance", "MIL-spec, Chemical Resistant"],
        ],
      },
    ],
    applications: [
      "Radome seals",
      "Cable sheathing",
      "Outdoor protective covers",
      "Exterior weather-exposed aerospace components",
    ],
    certifications: ["MIL-spec chemical resistance", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What is CSM/Hypalon® best suited for?", a: "Applications requiring long-term chemical, ozone, UV and weathering resistance, such as radome seals and outdoor covers." },
      { q: "What is the operating temperature range?", a: "−40°C to +120°C." },
      { q: "What thickness options are available?", a: "1mm to 10mm across a 50–70 Shore A hardness range." },
    ],
    relatedProducts: ["fkm-viton-aeroflex-milspec-aerospace", "epdm-enviroseal-supreme-aerospace", "fire-retardant-railway-rubber-sheet-en45545"],
  },

  "epdm-enviroseal-supreme-aerospace": {
    slug: "epdm-enviroseal-supreme-aerospace",
    seoTitle: "EPDM Weather & Ozone-Resistant Rubber Sheet | EnviroSeal Supreme™",
    metaDescription: "EnviroSeal Supreme™ EPDM rubber sheet for aerospace & defence. −50°C to +150°C, ASTM D2000/D1149. Ground-support equipment seals, exterior gaskets.",
    breadcrumbName: "EPDM Weather-Resistant Sheet",
    h1: "EPDM Weather & Ozone-Resistant Rubber Sheets for Aerospace & Defence",
    heroSubheadline: "EnviroSeal Supreme™ EPDM sheets deliver dependable ozone, UV and weathering resistance across ground-support equipment and exterior aerospace sealing applications.",
    overview: "EnviroSeal Supreme™ is an EPDM rubber sheet range engineered for aerospace and defence applications exposed to sustained outdoor weathering — ground-support equipment seals, exterior gaskets and environmental enclosure seals. The compound operates from −50°C to +150°C across a 50–75 Shore A hardness range, with thicknesses from 0.8mm to 25mm, and complies with ASTM D2000 and ASTM D1149 ozone-resistance testing.",
    keyBenefits: [
      "Wide operating range: −50°C to +150°C",
      "Excellent ozone, UV and weathering resistance per ASTM D1149",
      "50–75 Shore A hardness range for gaskets and seals",
      "ASTM D2000 classified for aerospace and defence specification",
      "Available in 0.8mm to 25mm thickness",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer", "EPDM"],
          ["Hardness", "50–75 Shore A"],
          ["Temperature Range", "−50°C to +150°C"],
          ["Thickness Range", "0.8–25mm"],
          ["Key Resistance", "Ozone, UV, weathering, wide-temperature swings"],
          ["Standard Compliance", "ASTM D2000, ASTM D1149"],
        ],
      },
    ],
    applications: [
      "Ground-support equipment seals",
      "Exterior aerospace gaskets",
      "Environmental enclosure seals",
      "Outdoor weather-exposed defence equipment sealing",
    ],
    certifications: ["ASTM D2000", "ASTM D1149 (ozone resistance)", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What temperature range does EnviroSeal Supreme™ cover?", a: "−50°C to +150°C, suited to outdoor and ground-support equipment applications." },
      { q: "How is ozone resistance verified?", a: "Per ASTM D1149 ozone-resistance testing." },
      { q: "What thicknesses are available?", a: "0.8mm to 25mm across a 50–75 Shore A hardness range." },
    ],
    relatedProducts: ["csm-hypalon-thermalguard-pro-aerospace", "fkm-viton-aeroflex-milspec-aerospace", "aquashield-elite-epdm-waterproofing-construction"],
  },

  "bridgeguard-pro-nr-bearing-pad-construction": {
    slug: "bridgeguard-pro-nr-bearing-pad-construction",
    seoTitle: "Natural Rubber Structural Bearing Pad | BridgeGuard Pro™",
    metaDescription: "BridgeGuard Pro™ natural rubber structural bearing pads — IRC:83, BS 5400, AASHTO compliant. −55°C to +80°C, 10–75mm laminated. Bridge bearings, isolation pads.",
    breadcrumbName: "Natural Rubber Bearing Pad",
    h1: "Natural Rubber Structural Bearing Pads for Bridges & Building Isolation",
    heroSubheadline: "BridgeGuard Pro™ laminated elastomeric bearing pads absorb compression, shear and impact loads across bridge and structural isolation applications built to IRC:83, BS 5400 and AASHTO standards.",
    overview: "BridgeGuard Pro™ is a laminated natural rubber structural bearing pad range engineered for bridges, flyovers and building isolation systems. Formulated to a 55–70 Shore A hardness and rated from −55°C to +80°C, the pads are supplied in 10–75mm laminated thickness and comply with IRC:83, BS 5400 and AASHTO structural bearing standards, providing dependable compression, shear and impact absorption over decades of structural service.",
    keyBenefits: [
      "Compliant with IRC:83, BS 5400 and AASHTO bridge bearing standards",
      "Laminated construction from 10mm to 75mm for varying load requirements",
      "Reliable performance from −55°C to +80°C",
      "Absorbs compression, shear and impact loads in structural applications",
      "Decades-proven natural rubber compound for civil infrastructure",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer", "Natural Rubber (NR), laminated"],
          ["Hardness", "55–70 Shore A"],
          ["Temperature Range", "−55°C to +80°C"],
          ["Thickness Range", "10–75mm (laminated)"],
          ["Key Resistance", "Compression, shear, impact"],
          ["Standard Compliance", "IRC:83, BS 5400, AASHTO"],
        ],
      },
    ],
    applications: [
      "Bridge bearings",
      "Structural isolation pads",
      "Building movement pads",
      "Flyover and viaduct bearing systems",
    ],
    certifications: ["IRC:83", "BS 5400", "AASHTO", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What standards do these bearing pads comply with?", a: "IRC:83, BS 5400 and AASHTO structural elastomeric bearing standards." },
      { q: "What thickness range is available?", a: "10mm to 75mm in laminated construction." },
      { q: "What loads can these pads absorb?", a: "Compression, shear and impact loads typical of bridge and building movement applications." },
    ],
    relatedProducts: ["aquashield-elite-epdm-waterproofing-construction", "neoprene-cr-construction-sealing-sheet"],
  },

  "aquashield-elite-epdm-waterproofing-construction": {
    slug: "aquashield-elite-epdm-waterproofing-construction",
    seoTitle: "EPDM Waterproofing Membrane Sheet | AquaShield Elite™",
    metaDescription: "AquaShield Elite™ EPDM waterproofing membrane — ASTM D4637, UV resistant. −45°C to +150°C, 0.8–3mm. Flat roof waterproofing, pond liners, plaza decks.",
    breadcrumbName: "EPDM Waterproofing Membrane",
    h1: "EPDM Waterproofing Membrane Sheets for Roofing, Pond Liners & Plaza Decks",
    heroSubheadline: "AquaShield Elite™ EPDM membranes deliver decades of watertight performance across roofing, pond-lining and plaza-deck waterproofing applications.",
    overview: "AquaShield Elite™ is an EPDM waterproofing membrane sheet engineered for flat roofing, pond lining and plaza deck waterproofing. Operating from −45°C to +150°C across a 40–60 Shore A hardness range, the membrane is supplied in 0.8mm to 3mm thickness and complies with ASTM D4637, the standard specification for EPDM sheet used in single-ply roof membranes, with excellent UV, ozone, water and weather resistance.",
    keyBenefits: [
      "ASTM D4637 compliant single-ply roofing membrane compound",
      "Excellent UV, ozone, water and weather resistance",
      "Wide operating range: −45°C to +150°C",
      "40–60 Shore A hardness for flexible membrane installation",
      "Available in 0.8mm to 3mm thickness",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer", "EPDM"],
          ["Hardness", "40–60 Shore A"],
          ["Temperature Range", "−45°C to +150°C"],
          ["Thickness Range", "0.8–3mm"],
          ["Key Resistance", "UV, ozone, water, weather"],
          ["Standard Compliance", "ASTM D4637"],
        ],
      },
    ],
    applications: [
      "Flat roof waterproofing",
      "Pond liners",
      "Plaza deck waterproofing",
      "Podium and terrace waterproofing membranes",
    ],
    certifications: ["ASTM D4637", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What standard governs this membrane?", a: "ASTM D4637, the standard specification for EPDM sheet used in single-ply roof membranes." },
      { q: "What is the operating temperature range?", a: "−45°C to +150°C." },
      { q: "What thicknesses are available?", a: "0.8mm to 3mm." },
    ],
    relatedProducts: ["bridgeguard-pro-nr-bearing-pad-construction", "neoprene-cr-construction-sealing-sheet", "epdm-enviroseal-supreme-aerospace"],
  },

  "neoprene-cr-construction-sealing-sheet": {
    slug: "neoprene-cr-construction-sealing-sheet",
    seoTitle: "Neoprene (CR) Rubber Sheet for Construction Sealing & Joints",
    metaDescription: "SealMaster Flex™ neoprene (chloroprene) construction sealing sheet — ASTM D2000, IS 6240. Standard, Marine, Fire-Resistant (UL94 V-0) & Chemical-Resistant grades.",
    breadcrumbName: "Neoprene Construction Sealing Sheet",
    h1: "Neoprene (Chloroprene/CR) Rubber Sheet for Construction Sealing & Expansion Joints",
    heroSubheadline: "SealMaster Flex™ neoprene sheets provide chemical, oil and weather resistance across highway, marine, tunnel and chemical-plant sealing applications.",
    overview: "SealMaster Flex™ is a premium chloroprene rubber (neoprene/CR) sealing sheet engineered for demanding construction environments — highway expansion joints, marine and port infrastructure, tunnels and chemical-plant seals. The Standard Construction grade (SMF-65, 65±5 Shore A, 15–18 MPa tensile) offers excellent UV/ozone resistance per ASTM D2000 and IS 6240. The Marine Grade (SMF-Marine, 70±5 Shore A, oil swell <25%) is enhanced for saltwater resistance. The Fire Resistant grade (SMF-FR, 65±5 Shore A) is self-extinguishing to UL 94 V-0 for tunnel and underground construction. The Industrial Chemical grade (SMF-Chem, 70±5 Shore A, oil swell <20%) offers extended chemical compatibility, rated to +120°C. All grades are available in thicknesses from 1mm to 25mm (up to 50mm custom).",
    keyBenefits: [
      "Outstanding performance across marine, industrial and infrastructure environments",
      "Superior resistance to oils, acids and industrial chemicals",
      "Exceptional ozone, UV and weathering resistance",
      "Self-extinguishing Fire-Resistant grade (UL 94 V-0) for critical safety applications",
      "Consistent density and thickness for precise, reliable sealing",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Grade", "Hardness", "Tensile Strength", "Temperature Range", "Special Properties"],
        rows: [
          ["Standard Construction (SMF-65)", "65 ± 5 Shore A", "15–18 MPa", "−40°C to +100°C", "General purpose"],
          ["Marine Grade (SMF-Marine)", "70 ± 5 Shore A", "18–20 MPa", "−30°C to +100°C", "Saltwater resistant, oil swell <25%"],
          ["Fire Resistant (SMF-FR)", "65 ± 5 Shore A", "15–17 MPa", "−30°C to +120°C", "Self-extinguishing, UL 94 V-0"],
          ["Industrial Chemical (SMF-Chem)", "70 ± 5 Shore A", "16–19 MPa", "−30°C to +120°C", "Extended chemical compatibility, oil swell <20%"],
        ],
      },
    ],
    applications: [
      "Highway and bridge expansion joint sealing",
      "Port and marine infrastructure sealing (Marine grade)",
      "Tunnel and underground construction (Fire-Resistant grade)",
      "Chemical plant construction seals (Industrial Chemical grade)",
    ],
    certifications: ["ASTM D2000", "IS 6240", "UL 94 V-0 (Fire-Resistant grade)", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "Which neoprene grade is best for marine and port infrastructure?", a: "The Marine Grade (SMF-Marine) is enhanced for saltwater resistance with oil swell below 25% and 18–20 MPa tensile strength." },
      { q: "Is a fire-resistant grade available for tunnel construction?", a: "Yes — the Fire Resistant grade (SMF-FR) is self-extinguishing to UL 94 V-0, designed for tunnel and underground construction." },
      { q: "What temperature range does this neoprene sheet handle?", a: "−40°C to +100°C for the Standard grade, up to −30°C to +120°C for the Fire-Resistant and Industrial Chemical grades." },
      { q: "Which grade offers the best chemical resistance?", a: "The Industrial Chemical grade (SMF-Chem) provides extended chemical compatibility with oil swell below 20%." },
    ],
    relatedProducts: ["aquashield-elite-epdm-waterproofing-construction", "bridgeguard-pro-nr-bearing-pad-construction", "fras-underground-mining-rubber-sheet-mdg3608"],
  },

  "high-voltage-silicone-insulator-housing": {
    slug: "high-voltage-silicone-insulator-housing",
    seoTitle: "High-Voltage Silicone Insulator Housing — 33kV–765kV | IS 13381",
    metaDescription: "PowerGuard Silicone™ HTV silicone insulator housings for 33kV–765kV power transmission. IS 13381 & IEC 62217 compliant, −50°C to +200°C, CPRI/NABL type-tested.",
    breadcrumbName: "Silicone Insulator Housing",
    h1: "High-Voltage Silicone Rubber Insulator Housings for Power Transmission (33kV–765kV)",
    heroSubheadline: "PowerGuard Silicone™ insulators combine outstanding dielectric performance with self-cleaning hydrophobic surfaces — engineered for India's coastal, industrial and high-pollution power-grid environments.",
    overview: "PowerGuard Silicone™ is a premium HTV (High Temperature Vulcanized) silicone rubber insulator housing range engineered for India's electrical transmission infrastructure. Available across four voltage classes — Standard Voltage (PGS-33, 33kV), High Voltage (PGS-132, 132kV), Extra High Voltage (PGS-400, 400kV) and Ultra High Voltage (PGS-765, 765kV) — compound hardness increases from 65±5 to 75±5 Shore A and dielectric strength scales from >20 kV/mm to >35 kV/mm with voltage class. All grades operate from −50°C to +200°C and maintain tracking resistance (CTI) above 600. The hydrophobic surface — contact angles from >90° to >100° — provides self-cleaning performance in coastal salt-spray, industrial pollution and monsoon conditions. Insulators are type-tested and approved by CPRI/NABL-accredited laboratories.",
    keyBenefits: [
      "Covers the full transmission voltage spectrum: 33kV distribution to 765kV ultra-high-voltage",
      "Operates from −50°C to +200°C with tracking resistance (CTI) >600 across all grades",
      "Hydrophobic, self-cleaning surface reduces maintenance in polluted/coastal environments",
      "Dielectric strength scales from >20 kV/mm to >35 kV/mm by voltage class",
      "CPRI/NABL type-tested and approved for India's diverse climatic conditions",
    ],
    specTables: [
      {
        title: "Technical Specifications by Voltage Class",
        columns: ["Voltage Rating", "Hardness", "Dielectric Strength (min)", "Temperature Range", "Environmental Rating"],
        rows: [
          ["33kV (PGS-33)", "65 ± 5 Shore A", ">20 kV/mm", "−50°C to +200°C", "Standard pollution"],
          ["132kV (PGS-132)", "70 ± 5 Shore A", ">25 kV/mm", "−50°C to +200°C", "Medium pollution"],
          ["400kV (PGS-400)", "70 ± 5 Shore A", ">30 kV/mm", "−50°C to +200°C", "Heavy pollution"],
          ["765kV (PGS-765)", "75 ± 5 Shore A", ">35 kV/mm", "−50°C to +200°C", "Extreme pollution"],
        ],
      },
    ],
    applications: [
      "Distribution line and substation insulators (33kV)",
      "Transmission line insulators (132kV)",
      "High-voltage transmission insulators (400kV)",
      "Ultra-high-voltage grid insulators (765kV)",
      "Coastal and heavy-pollution power infrastructure",
    ],
    certifications: ["IS 13381", "IEC 62217", "CPRI/NABL type-tested and approved", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What voltage range do these silicone insulators cover?", a: "From 33kV (distribution lines/substations) up to 765kV (ultra-high-voltage transmission grid), across four engineered grades." },
      { q: "How does the hydrophobic surface help in coastal or polluted areas?", a: "The self-cleaning hydrophobic surface (contact angles >90° to >100°) reduces dirt/salt buildup and maintenance requirements." },
      { q: "Are these insulators independently tested?", a: "Yes — they are type tested and approved by CPRI/NABL-accredited laboratories and comply with IS 13381 and IEC 62217." },
    ],
    relatedProducts: ["aquashield-elite-epdm-waterproofing-construction", "electrical-insulation-mat-railway-metro-is15652", "anti-static-esd-silicone-sheet-railway"],
  },

  "thermal-expansion-joint-rubber-sheet-epc": {
    slug: "thermal-expansion-joint-rubber-sheet-epc",
    seoTitle: "Thermal Expansion Joint Rubber Sheet — EPDM & Multi-Polymer | EPC",
    metaDescription: "ThermoFlex Pro™ thermal expansion joint sheets for power plants & refineries. EPDM, Neoprene & NBR grades, −50°C to +200°C, ASTM D2000/F37. Steam, boiler, UV & oil/fuel service.",
    breadcrumbName: "Thermal Expansion Joint Sheet",
    h1: "Thermal Expansion Joint Rubber Sheets for Power Plants, Refineries & EPC Projects",
    heroSubheadline: "ThermoFlex Pro™ elastomeric expansion joint sheets seamlessly accommodate thermal movement and vibration in the most demanding industrial environments — without compromising operational continuity.",
    overview: "ThermoFlex Pro™ is a purpose-built elastomeric thermal expansion joint sheet range engineered for power plants, refineries and chemical-processing facilities. The line spans six compound types: Standard EPDM (60–70 Shore A, −50°C to +150°C); Heat-Resistant Peroxide-Cured EPDM (65–80 Shore A, −40°C to +200°C) for boiler applications; Steam-Resistant EPDM (60–75 Shore A, −30°C to +180°C) for steam lines and pressure vessels; UV-Resistant Weather-Grade EPDM (60–70 Shore A, −50°C to +150°C); High-Performance Neoprene (50–70 Shore A, −30°C to +120°C); and NBR (60–80 Shore A, −20°C to +100°C) for oil/fuel-contact applications. All grades deliver minimum tensile strength of 12–15 MPa, elongation of 300–450% and compression set below 25%, in compliance with ASTM D2000, ASTM F37 and IS 15652.",
    keyBenefits: [
      "Six compound types cover the full range of power-plant and refinery thermal-cycling environments",
      "Peroxide-cured EPDM grade handles continuous duty to +200°C for boiler applications",
      "Special steam-resistant EPDM for steam lines and pressure vessels up to +180°C",
      "NBR grade specifically engineered for oil/fuel-contact expansion joints",
      "Minimum tensile 12–15 MPa, elongation 300–450%, compression set <25%",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Grade Type", "Material", "Shore A Hardness", "Temperature Range", "Key Applications"],
        rows: [
          ["Standard EPDM", "Premium EPDM", "60–70°", "−50°C to +150°C", "General thermal expansion joints"],
          ["Heat Resistant", "Peroxide-cured EPDM", "65–80°", "−40°C to +200°C", "Boiler applications, high-temp zones"],
          ["Steam Resistant", "Special EPDM formulation", "60–75°", "−30°C to +180°C", "Steam lines, pressure vessels"],
          ["UV Resistant", "Weather-resistant EPDM", "60–70°", "−50°C to +150°C", "Outdoor installations"],
          ["Neoprene Grade", "High-Performance Chloroprene", "50–70°", "−30°C to +120°C", "Chemical resistance required"],
          ["NBR Grade", "Nitrile Rubber", "60–80°", "−20°C to +100°C", "Oil/fuel contact applications"],
        ],
      },
      {
        title: "Common Specifications (All Grades)",
        columns: ["Property", "Specification"],
        rows: [
          ["Tensile Strength", "Minimum 12–15 MPa"],
          ["Elongation at Break", "300–450%"],
          ["Compression Set", "<25% (70°C, 22 hrs)"],
          ["Standards Compliance", "ASTM D2000, ASTM F37, IS 15652"],
        ],
      },
    ],
    applications: [
      "Power-plant boiler and steam-line expansion joints (Heat Resistant / Steam Resistant EPDM)",
      "Refinery and petrochemical process-line thermal joints",
      "Outdoor expansion joints exposed to UV and ozone (UV Resistant EPDM)",
      "Chemical-plant ducting and pipe joints requiring corrosion resistance (Neoprene)",
      "Oil/fuel piping expansion joints (NBR)",
    ],
    certifications: ["ASTM D2000", "ASTM F37", "IS 15652", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What is the highest temperature this expansion joint sheet can handle?", a: "The Heat-Resistant Peroxide-Cured EPDM grade handles continuous service to +200°C, suited for boiler applications." },
      { q: "Which grade is recommended for steam lines and pressure vessels?", a: "The Steam-Resistant Special EPDM formulation, rated −30°C to +180°C." },
      { q: "Is there an oil-resistant grade for fuel piping?", a: "Yes — the NBR grade is specifically engineered for −20°C to +100°C oil and fuel-contact expansion joints." },
    ],
    relatedProducts: ["industrial-flange-gasket-sheet-cna-epdm-fkm", "multi-purpose-equipment-protection-rubber-sheet", "nbr-oil-fuel-service-sheet-automotive"],
  },

  "industrial-flange-gasket-sheet-cna-epdm-fkm": {
    slug: "industrial-flange-gasket-sheet-cna-epdm-fkm",
    seoTitle: "Industrial Flange Gasket Sheet — CNA, EPDM, FKM, Neoprene | ASME B16.5",
    metaDescription: "SealMaster Elite™ gasket sheets for piping, pressure vessels & heat exchangers. CNA (up to 370°C), EPDM, FKM (2,500 PSI) & Neoprene grades. ASME B16.5, ASTM F104/F36 compliant.",
    breadcrumbName: "Flange Gasket Sheet",
    h1: "Industrial Flange Gasket Sheets — CNA, EPDM, FKM/Viton & Neoprene Grades",
    heroSubheadline: "SealMaster Elite™ delivers zero-failure sealing for the most critical piping systems, pressure vessels and heat exchangers in EPC, refinery and chemical-processing applications.",
    overview: "SealMaster Elite™ is a high-performance flange gasket sheet range formulated for critical industrial sealing across piping systems, pressure vessels and heat exchangers. The line covers six material grades: a High-Temp Compressed Non-Asbestos (CNA) sheet rated to 370°C at up to 2,000 PSI; a Premium EPDM gasket (−40°C to +150°C, 1,500 PSI); a FKM/Viton® grade (−30°C to +200°C, 2,500 PSI) for maximum chemical resistance; and three Neoprene grades — C50 for 1,200 PSI oil-resistant duty, C60 for medium-hardness 1,400 PSI service, and C70 for high-hardness 1,600 PSI applications. All elastomeric grades deliver elongation of 350–450% with full ASME B16.5, ASTM F104 and ASTM F36 compliance. The CNA grade additionally meets BS2752.",
    keyBenefits: [
      "High-Temp CNA grade: 700°F (370°C) continuous service at up to 2,000 PSI",
      "FKM/Viton grade: highest chemical resistance at up to 2,500 PSI, rated to +200°C",
      "Three Neoprene hardness variants (C50/C60/C70) for application-matched sealing",
      "ASME B16.5, ASTM F104, ASTM F36 and BS2752 compliance",
      "Low creep, high recovery (CNA grade) for leak-free long-term sealing",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Grade", "Material", "Operating Temp", "Pressure Rating", "Thickness Range"],
        rows: [
          ["High-Temp CNA", "Compressed Non-Asbestos", "Up to 370°C (700°F)", "Up to 2,000 PSI", "1/32\" to 1/4\""],
          ["EPDM Gasket", "Premium EPDM", "−40°C to +150°C", "Up to 1,500 PSI", "0.8mm to 6.5mm"],
          ["Viton (FKM)", "Fluoroelastomer", "−30°C to +200°C", "Up to 2,500 PSI", "1mm to 5mm"],
          ["Neoprene C50", "Chloroprene", "−30°C to +120°C", "Up to 1,200 PSI", "1mm to 10mm"],
          ["Neoprene C60", "Chloroprene", "−30°C to +120°C", "Up to 1,400 PSI", "1mm to 10mm"],
          ["Neoprene C70", "Chloroprene", "−30°C to +120°C", "Up to 1,600 PSI", "1mm to 10mm"],
        ],
      },
    ],
    applications: [
      "High-temperature flanged pipe joints in refineries and power plants (CNA grade)",
      "HVAC and water-treatment piping gaskets (EPDM grade)",
      "Chemical-plant and aggressive-service flanges (FKM/Viton grade)",
      "Oil-resistant pipe flanges (Neoprene C50–C70 grades)",
      "Pressure-vessel and heat-exchanger gaskets across all grades",
    ],
    certifications: ["ASME B16.5", "ASTM F104", "ASTM F36", "BS2752", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "Which gasket grade handles the highest temperature?", a: "The High-Temp CNA (Compressed Non-Asbestos) grade withstands up to 700°F (370°C) with up to 2,000 PSI pressure rating." },
      { q: "Which grade offers the highest pressure rating?", a: "The FKM/Viton grade is rated up to 2,500 PSI — the highest in the SealMaster Elite range." },
      { q: "What is the difference between Neoprene C50, C60 and C70?", a: "C50 is softest for oil-resistance at 1,200 PSI; C60 is medium-hardness at 1,400 PSI; C70 is highest hardness at 1,600 PSI." },
    ],
    relatedProducts: ["thermal-expansion-joint-rubber-sheet-epc", "multi-purpose-equipment-protection-rubber-sheet", "viton-chemical"],
  },

  "multi-purpose-equipment-protection-rubber-sheet": {
    slug: "multi-purpose-equipment-protection-rubber-sheet",
    seoTitle: "Multi-Purpose Rubber Protection Sheet — NR, SBR & EPDM | EPC Industrial",
    metaDescription: "InduShield Universal™ equipment protection sheets — NR, SBR & EPDM grades, 1–50mm, electrical insulation up to 110kV. IS 15652/5424/4748 compliant.",
    breadcrumbName: "Multi-Purpose Equipment Protection Sheet",
    h1: "Multi-Purpose Equipment Protection Rubber Sheets for Industrial & EPC Projects",
    heroSubheadline: "InduShield Universal™ combines exceptional abrasion resistance with reliable electrical insulation and chemical resistance in a versatile multi-polymer range — the go-to protection sheet for diverse EPC project requirements.",
    overview: "InduShield Universal™ is a comprehensive equipment protection sheet range spanning six polymer types, engineered for equipment isolation, electrical insulation and industrial flooring across large-scale EPC and industrial maintenance projects. The Standard Natural Rubber grade (30–60 Shore A) covers general equipment protection; High-Hardness Natural Rubber (65–80 Shore A) is engineered for heavy-duty flooring; SBR Commercial (40–70 Shore A, up to 50mm) is a cost-effective workhorse; EPDM Electrical (60–75 Shore A) provides insulation up to 110kV; EPDM Chemical (55–70 Shore A) is formulated for chemical-exposure areas; and NR/SBR/EPDM Multi-Purpose Blend (50–65 Shore A) covers versatile project requirements. All grades are available in smooth, textured or chequered surface finishes, with compliance to IS 15652, IS 5424 and IS 4748.",
    keyBenefits: [
      "Six polymer grades covering abrasion resistance, electrical insulation (up to 110kV) and chemical resistance",
      "Widest thickness range in the BRI catalog: 1mm to 50mm (SBR grade)",
      "EPDM Electrical grade provides insulation rated to 110kV for switchgear and panel protection",
      "Available in smooth, textured or chequered surface options for traction and comfort",
      "Compliant with IS 15652, IS 5424, IS 4748 and various industry standards",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Grade Type", "Material", "Shore A Hardness", "Thickness Range", "Key Applications"],
        rows: [
          ["Standard Natural", "Natural Rubber (NR)", "30–60°", "1–25mm", "General equipment protection"],
          ["High-Hardness Natural", "Natural Rubber (NR)", "65–80°", "2–20mm", "Heavy-duty flooring"],
          ["SBR Commercial", "Styrene Butadiene Rubber", "40–70°", "1–50mm", "Cost-effective general applications"],
          ["EPDM Electrical", "Premium EPDM", "60–75°", "3–25mm", "Electrical insulation (up to 110kV)"],
          ["EPDM Chemical", "Chemical-Resistant EPDM", "55–70°", "1–15mm", "Chemical exposure areas"],
          ["Multi-Purpose Blend", "NR/SBR/EPDM blend", "50–65°", "2–30mm", "Versatile project requirements"],
        ],
      },
    ],
    applications: [
      "Equipment vibration isolation pads and anti-vibration mounts",
      "Electrical switchgear and panel flooring (EPDM Electrical — up to 110kV)",
      "Industrial maintenance flooring and walkways (High-Hardness NR — chequered)",
      "Chemical-plant floor and equipment protection (EPDM Chemical)",
      "General-purpose EPC project protection sheeting (NR/SBR/EPDM Blend)",
    ],
    certifications: ["IS 15652", "IS 5424", "IS 4748", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "Which grade provides electrical insulation for switchgear protection?", a: "The EPDM Electrical grade, available in 3–25mm thickness, provides insulation rated up to 110kV." },
      { q: "Which grade is best for heavy-duty industrial flooring?", a: "The High-Hardness Natural Rubber grade (65–80 Shore A) is engineered for heavy-duty flooring." },
      { q: "What is the thickest option available?", a: "The SBR Commercial grade is available up to 50mm, the widest in the range." },
    ],
    relatedProducts: ["thermal-expansion-joint-rubber-sheet-epc", "industrial-flange-gasket-sheet-cna-epdm-fkm", "electrical-insulation-mat-railway-metro-is15652"],
  },

  "anti-abrasive-rubber-sheet-mining-cement": {
    slug: "anti-abrasive-rubber-sheet-mining-cement",
    seoTitle: "Anti-Abrasive Rubber Sheet for Mining & Cement — SBR/NR Grade",
    metaDescription: "MineGuard Pro anti-abrasive rubber sheets — up to 3× longer life in mining & cement plants. SBR/NR compound, resists limestone, clinker & abrasive chemicals.",
    breadcrumbName: "Anti-Abrasive Rubber Sheet",
    h1: "Anti-Abrasive Rubber Sheets for Mining & Cement Plant Equipment Protection",
    heroSubheadline: "MineGuard Pro delivers up to 3× longer service life versus standard lining materials — engineered specifically for the relentless abrasion of limestone, clinker, ore and cement processing chemicals.",
    overview: "MineGuard Pro Anti-Abrasive Rubber Sheets are formulated from high-grade SBR/NR polymer blends reinforced with advanced abrasion-resisting agents specifically developed for mining and cement processing environments. The compound withstands continuous particle impact from limestone, clinker, iron ore and other abrasive materials, while resisting the chemical attack of cement dust and processing chemicals — delivering a documented service life up to 3× longer than standard rubber sheets. Supplied in custom thicknesses and profiles for chute linings, cyclone linings, transfer point protection and equipment guards.",
    keyBenefits: [
      "Up to 3× longer service life versus standard rubber sheets in mining/cement environments",
      "Superior resistance to cuts, gouges and abrasion from limestone, clinker and ore",
      "Excellent chemical resistance to cement dust and processing chemicals",
      "Easy installation with standard bonding adhesives",
      "Custom thickness and profile options for chute, cyclone and transfer-point lining",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer Base", "High-grade SBR/NR blend with advanced reinforcing agents"],
          ["Key Performance", "Abrasion resistance, impact resistance, cut/gouge resistance"],
          ["Chemical Resistance", "Cement dust, processing chemicals"],
          ["Installation", "Standard bonding adhesives"],
          ["Standard Compliance", "ASTM D412, ASTM D624, ASTM D2240"],
        ],
      },
    ],
    applications: [
      "Chute linings in limestone, clinker and ore handling",
      "Cyclone liners in cement and mineral processing",
      "Transfer point protection on conveyor systems",
      "Equipment guards and impact-protection covers",
    ],
    certifications: ["ASTM D412", "ASTM D624", "ASTM D2240", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "How much longer does MineGuard Pro last versus standard rubber sheets?", a: "Documented performance shows up to 3× longer service life than standard alternatives." },
      { q: "What abrasive materials does this sheet resist?", a: "Limestone, clinker, iron ore, cement dust and associated processing chemicals." },
      { q: "Is it available in custom thicknesses?", a: "Yes — supplied in custom thicknesses and profiles to match your specific chute or equipment geometry." },
    ],
    relatedProducts: ["chute-lining-rubber-sheet-mining-cement", "conveyor-skirt-board-rubber-mining-cement", "fras-underground-mining-rubber-sheet-mdg3608"],
  },

  "shot-blasting-impact-protection-rubber-sheet": {
    slug: "shot-blasting-impact-protection-rubber-sheet",
    seoTitle: "Shot Blasting Rubber Sheet — Impact Protection for Mining & Industrial Use",
    metaDescription: "BlastShield heavy-duty rubber sheets for shot blasting rooms, crusher guards & screening equipment. Maximum impact absorption, high rebound resilience.",
    breadcrumbName: "Shot-Blasting Impact Protection Sheet",
    h1: "Shot-Blasting & High-Impact Rubber Protection Sheets for Mining & Surface Preparation",
    heroSubheadline: "BlastShield's advanced polymer matrix absorbs and disperses high-velocity impact energy — delivering extended service life in shot-blasting rooms, crusher guards and impact-screening equipment.",
    overview: "BlastShield Heavy-Duty Protection Sheets represent the pinnacle of impact protection technology for shot blasting and high-velocity particle impact applications. The advanced polymer formulation absorbs and disperses kinetic energy from high-velocity abrasive media while maintaining structural integrity. The compound's excellent rebound resilience means sheets return to their original geometry rather than permanently deforming, sustaining consistent protection characteristics over an extended service life. Custom thickness options allow engineers to match lining thickness to impact intensity, with easy replacement panels keeping maintenance downtime to a minimum.",
    keyBenefits: [
      "Maximum impact absorption reduces structural damage to blasting room infrastructure and equipment",
      "Excellent rebound resilience sustains performance across repeated high-velocity blast cycles",
      "Custom thickness options matched to varying impact intensity levels",
      "Easy replacement system keeps maintenance downtime minimal",
      "Advanced polymer matrix prevents rapid deformation that causes premature failure",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer Base", "Advanced NR/SBR impact-absorbing compound"],
          ["Key Performance", "Impact absorption, rebound resilience, structural integrity under blast"],
          ["Thickness Options", "Custom — multiple profiles for varying impact intensity"],
          ["Standard Compliance", "ASTM D412, ASTM D2240, ISO 2230"],
        ],
      },
    ],
    applications: [
      "Shot-blasting room wall and floor lining",
      "Crusher guard lining",
      "Impact-protection walls in heavy materials handling",
      "Screening equipment liner panels",
    ],
    certifications: ["ASTM D412", "ASTM D2240", "ISO 2230", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What is the key engineering advantage of BlastShield versus standard rubber?", a: "Its high rebound resilience means the sheet returns to its original geometry after impact rather than permanently deforming." },
      { q: "Can thickness be customized for different impact intensities?", a: "Yes — custom thickness options allow engineering the correct profile for wall lining through to floor and primary-impact zones." },
      { q: "What applications is it suited for?", a: "Shot-blasting room walls and floors, crusher guards, impact-protection walls and screening equipment liners." },
    ],
    relatedProducts: ["anti-abrasive-rubber-sheet-mining-cement", "chute-lining-rubber-sheet-mining-cement", "fras-underground-mining-rubber-sheet-mdg3608"],
  },

  "conveyor-skirt-board-rubber-mining-cement": {
    slug: "conveyor-skirt-board-rubber-mining-cement",
    seoTitle: "Conveyor Skirt Board Rubber Sheet for Mining & Cement — 18–24 Month Life",
    metaDescription: "MineShield Pro™ conveyor skirt board system — 18–24 month service life vs 6–12 months standard. Reduces material spillage, dust & maintenance. ASTM D412/D624.",
    breadcrumbName: "Conveyor Skirt Board System",
    h1: "Conveyor Skirt Board Rubber System for Mining & Cement — Extended Service Life",
    heroSubheadline: "MineShield Pro™ delivers 18–24 months of reliable belt containment in the harshest Indian mining and cement conditions — where conventional skirt boards fail in 6–12 months.",
    overview: "MineShield Pro™ revolutionises conveyor belt containment with breakthrough abrasion resistance that outlasts traditional skirt board solutions by up to 100%. These skirt board systems create an effective barrier against material spillage while reducing dust emissions and maintenance costs. The proprietary compound combines superior flexibility for perfect belt conformity with exceptional tear resistance that prevents premature failure from sharp material impact. MineShield Pro™ delivers documented consistent performance for 18–24 months versus 6–12 months for conventional skirt boards, typically paying back its higher initial cost within 8–12 months. Available in safety orange, black and yellow, in 10mm to 25mm thickness across widths from 150mm to 2,000mm.",
    keyBenefits: [
      "18–24 month service life versus 6–12 months for conventional skirt boards — up to 100% longer",
      "Pays for itself within 8–12 months through reduced material loss and maintenance costs",
      "Superior belt-conforming flexibility eliminates spillage gaps at load zones",
      "Exceptional tear resistance prevents failure from sharp material impact",
      "Safety orange, black and yellow high-visibility color options available",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Property", "Specification"],
        rows: [
          ["Polymer Base", "Proprietary abrasion-resistant compound"],
          ["Thickness Range", "10mm to 25mm"],
          ["Width Range", "150mm to 2,000mm"],
          ["Length Options", "10m, 20m, 33ft rolls"],
          ["Colors", "Safety orange, black, yellow (high-visibility)"],
          ["Standard Compliance", "ASTM D412, D624, D2240, ISO 2230"],
        ],
      },
    ],
    applications: [
      "Conveyor belt containment at transfer and loading points (primary application)",
      "Material spillage prevention on conveyor systems",
      "Dust-emission reduction at conveyor skirt interfaces",
      "Cement-plant conveyor belt sealing",
    ],
    certifications: ["ASTM D412", "D624", "D2240", "ISO 2230", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "How long does MineShield Pro™ last compared to standard skirt boards?", a: "18–24 months versus 6–12 months for conventional alternatives — up to 100% longer service life." },
      { q: "How quickly does it pay back its cost?", a: "Typically within 8–12 months through reduced material loss, lower maintenance costs and extended equipment life." },
      { q: "What colours are available?", a: "Safety orange, black and yellow (high-visibility options)." },
    ],
    relatedProducts: ["anti-abrasive-rubber-sheet-mining-cement", "chute-lining-rubber-sheet-mining-cement", "fras-underground-mining-rubber-sheet-mdg3608"],
  },

  "chute-lining-rubber-sheet-mining-cement": {
    slug: "chute-lining-rubber-sheet-mining-cement",
    seoTitle: "Chute Lining Rubber Sheet for Cement Plants & Mining — ArmorLite Ultra",
    metaDescription: "ArmorLite Ultra™ chute lining sheets — 200–300% equipment life extension, abrasion loss 85–200mm³, tensile 250–260 kg/cm². Validated in 50+ Indian installations.",
    breadcrumbName: "Chute Lining System",
    h1: "Ultra Abrasion-Resistant Chute Lining Rubber Sheets for Cement Plants & Mining",
    heroSubheadline: "ArmorLite Ultra™ extends chute and transfer-point equipment life by 200–300% — validated across 50+ Indian cement-plant and mining installations, with documented service-life improvements of 18–36 months.",
    overview: "ArmorLite Ultra™ combines laboratory-proven abrasion resistance with field-tested durability at critical material-transfer points in cement plants and mining operations. The line is offered in three grades: ArmorLite Ultra 260 (Premium, 38±5 Shore A, tensile 260 kg/cm², abrasion loss 85 mm³) for premium applications; ArmorLite Ultra 250 (Heavy Duty, 50±5 Shore A, tensile 250 kg/cm², abrasion loss 65 mm³); and ArmorLite Ultra 200 (General Purpose, 60±5 Shore A, tensile 200 kg/cm², abrasion loss 70 mm³). Validated in over 50 installations across India's major cement and mining operations, the documented service-life improvement versus standard alternatives is 18–36 months. Technical field service is included for proper installation.",
    keyBenefits: [
      "200–300% extension of chute and equipment service life versus standard lining materials",
      "Molecular-level wear resistance reduces replacement frequency by up to 65%",
      "Advanced impact absorption prevents structural damage to underlying chute bodies",
      "Validated in 50+ Indian cement-plant and mining installations",
      "Technical field service included for installation and performance optimisation",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Grade", "Hardness (Shore A)", "Tensile Strength (kg/cm²)", "Abrasion Loss (mm³)", "Tear Strength (kgf/cm²)"],
        rows: [
          ["ArmorLite Ultra 260 (Premium)", "38 ± 5", "260", "85", "85"],
          ["ArmorLite Ultra 250 (Heavy-duty)", "50 ± 5", "250", "65", "75"],
          ["ArmorLite Ultra 200 (General purpose)", "60 ± 5", "200", "70", "65"],
        ],
      },
    ],
    applications: [
      "Limestone and clinker chute linings in cement plants",
      "Iron ore, coal and mineral transfer-point linings in mines",
      "Conveyor head and tail chute protection",
      "Crusher discharge chute linings",
    ],
    certifications: ["ASTM D412", "D624", "D2240", "ISO 2230", "ISO 9001:2015 certified manufacturing", "Technical field service available for installation"],
    faqs: [
      { q: "How much does ArmorLite Ultra extend chute equipment life?", a: "Validated across 50+ installations, service-life improvements of 18–36 months are documented — equating to a 200–300% extension." },
      { q: "Which grade is recommended for the highest-abrasion cement or mining applications?", a: "ArmorLite Ultra 260 (38±5 Shore A) is the premium grade, with the highest tensile strength (260 kg/cm²) and tear resistance (85 kgf/cm²)." },
      { q: "Is installation support provided?", a: "Yes — technical field service is included for proper installation and performance optimisation." },
    ],
    relatedProducts: ["anti-abrasive-rubber-sheet-mining-cement", "conveyor-skirt-board-rubber-mining-cement", "fras-underground-mining-rubber-sheet-mdg3608"],
  },

  "fras-underground-mining-rubber-sheet-mdg3608": {
    slug: "fras-underground-mining-rubber-sheet-mdg3608",
    seoTitle: "FRAS Underground Mining Rubber Sheet — MDG 3608 | Fire Resistant Anti-Static",
    metaDescription: "SafeGuard FRAS™ underground mining rubber sheets — MDG 3608 certified. Self-extinguishing fire resistance + anti-static <10⁶ Ω. Ventilation seals, curtains & chute linings.",
    breadcrumbName: "FRAS Underground Protection Sheet",
    h1: "FRAS Underground Mining Rubber Sheets — Fire Resistant Anti-Static, MDG 3608 Certified",
    heroSubheadline: "SafeGuard FRAS™ is BRI's only dual-certified Fire Resistant Anti-Static rubber sheet — purpose-built for underground coal-mine environments where fire and static ignition sources represent life-safety risks.",
    overview: "SafeGuard FRAS™ delivers dual Fire Resistant Anti-Static (FRAS) certified properties for underground coal-mine applications. Certified to MDG 3608 (the Australian underground coal-mine standard, recognised by Indian regulatory frameworks) and compliant with ASTM D2863, IEC 61340 and IS 5098, the Premium grade (70±5 Shore A, tensile 200 kg/cm², surface resistance <10⁶ Ω) is engineered for critical-safety applications including ventilation seals and fire curtains; the Standard grade (65±5 Shore A, tensile 180 kg/cm², surface resistance <10⁷ Ω) covers general underground use. Both grades are self-extinguishing with minimal smoke generation while the anti-static surface dissipates static buildup that could trigger ignition. Supplied in 3–25mm thickness, 1,000–1,500mm width, 10–20m sheets in black.",
    keyBenefits: [
      "MDG 3608 certified — the recognised gold standard for underground coal-mine rubber safety",
      "Dual FRAS functionality: self-extinguishing fire resistance AND static dissipation in one compound",
      "Anti-static surface resistance: <10⁶ Ω (Premium) / <10⁷ Ω (Standard) — prevents static ignition",
      "Superior abrasion resistance alongside FRAS properties for chute and curtain applications",
      "Full certification documentation for regulatory compliance with Mine Safety requirements",
    ],
    specTables: [
      {
        title: "Technical Specifications",
        columns: ["Grade", "Hardness (Shore A)", "Tensile Strength (kg/cm²)", "Fire Resistance", "Anti-Static Properties"],
        rows: [
          ["SafeGuard FRAS Premium (Critical safety)", "70 ± 5", "200", "Self-extinguishing", "<10⁶ Ω surface resistance"],
          ["SafeGuard FRAS Standard (General underground)", "65 ± 5", "180", "Fire retardant", "<10⁷ Ω surface resistance"],
        ],
      },
    ],
    applications: [
      "Underground equipment curtains and fire barriers",
      "Ventilation seals and airlocks",
      "Transfer chute linings in underground operations",
      "Impact barriers and personnel-protection screens",
      "Electrical insulation systems in volatile underground environments",
    ],
    certifications: ["MDG 3608 (Underground Coal Mines)", "ASTM D2863 (Oxygen Index)", "IEC 61340 (Anti-static properties)", "IS 5098 (Fire resistance)", "ISO 9001:2015 certified manufacturing"],
    faqs: [
      { q: "What does FRAS stand for, and why does it matter underground?", a: "FRAS stands for Fire Resistant Anti-Static. Fire resistance prevents ignition from flame sources, while anti-static properties prevent static buildup that could itself trigger ignition in volatile atmospheres." },
      { q: "What is MDG 3608, and is it recognised in India?", a: "MDG 3608 is the Australian standard for underground coal-mine rubber components — referenced in Indian mine-safety regulatory frameworks." },
      { q: "What surface resistance values do the FRAS grades achieve?", a: "Premium grade: <10⁶ Ω; Standard grade: <10⁷ Ω — both measured per IEC 61340." },
    ],
    relatedProducts: ["anti-abrasive-rubber-sheet-mining-cement", "chute-lining-rubber-sheet-mining-cement", "fire-retardant-railway-rubber-sheet-en45545"],
  },
};

export function getProductDetail(slug: string): ProductDetail | undefined {
  return productDetails[slug];
}
