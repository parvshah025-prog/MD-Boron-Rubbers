import { useEffect, useRef } from "react";
import { Link, useSearch } from "wouter";
import { FileText, ChevronRight } from "lucide-react";
import { technicalResources } from "@/data/technicalResources";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const RUBBER_TYPES = ["NR", "SBR", "NBR", "EPDM", "Neoprene (CR)", "Silicone (VMQ)", "Viton (FKM)", "Butyl (IIR)", "Hypalon (CSM)", "HNBR", "FFKM"];

export function TechnicalResources() {
  const search = useSearch();
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && sectionRefs.current[hash]) {
      setTimeout(() => {
        sectionRefs.current[hash]?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  }, [search]);

  const setRef = (id: string) => (el: HTMLElement | null) => {
    sectionRefs.current[id] = el;
  };

  const scrollTo = (anchor: string) => {
    const el = sectionRefs.current[anchor];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const currentHash = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";

  return (
    <div className="flex flex-col w-full bg-white min-h-screen">
      {/* Page Header */}
      <div className="w-full py-10" style={{ background: '#07090f' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-2 text-xs mb-4" style={{ color: 'rgba(255,255,255,0.35)' }}>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/60">Technical Resources</span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#1A7FC1' }}>Engineering Reference</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Technical Resources</h1>
          <p className="text-base max-w-2xl" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Reference charts, property comparisons, chemical resistance data, and specification guides for 12 industrial rubber grades.
          </p>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-12 flex flex-col md:flex-row gap-10">

        {/* Sticky Left Sidebar */}
        <aside className="w-full md:w-[260px] shrink-0">
          <div className="sticky top-[80px] rounded-xl overflow-hidden border border-gray-200 shadow-sm">
            <div className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-white" style={{ background: '#1A7FC1' }}>
              Technical Resources
            </div>
            <div className="flex flex-col divide-y divide-gray-100 bg-white">
              {technicalResources.map(res => {
                const isActive = currentHash === res.anchor;
                return (
                  <button
                    key={res.id}
                    onClick={() => scrollTo(res.anchor)}
                    className="flex items-center gap-3 px-4 py-3.5 text-left transition-colors text-sm w-full"
                    style={isActive
                      ? { background: '#E8F4FD', color: '#1A7FC1', fontWeight: 600 }
                      : { color: '#4A5568' }
                    }
                    data-testid={`sidebar-${res.id}`}
                  >
                    <FileText className="w-4 h-4 shrink-0" style={{ color: isActive ? '#1A7FC1' : '#9CA3AF' }} />
                    {res.title}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Scrollable Main Content */}
        <main className="flex-1 min-w-0 flex flex-col gap-20 pb-20">

          {/* ─────────────────────────────────────────────── */}
          {/* 1. RUBBER PROPERTIES */}
          {/* ─────────────────────────────────────────────── */}
          <section ref={setRef("rubber-properties")} id="rubber-properties" className="scroll-mt-24">
            <SectionHeader num={1} title="Rubber Properties" />
            <p className="text-gray-600 mb-8 leading-relaxed">
              Selecting the right elastomer involves balancing physical, mechanical, and chemical properties. This guide compares 12 common industrial rubber grades across critical performance metrics.
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-10">
              <table className="w-full text-xs md:text-sm text-left min-w-[700px]">
                <thead style={{ background: '#1A7FC1' }}>
                  <tr>
                    <th className="px-4 py-4 text-white font-bold">Property</th>
                    {RUBBER_TYPES.map(r => (
                      <th key={r} className="px-3 py-4 text-white font-bold text-center whitespace-nowrap">{r}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { prop: "Temp Range", row: ["○", "○", "◉", "●", "◉", "●", "●", "◉", "◉", "●", "●"] },
                    { prop: "Oil Resistance", row: ["×", "×", "●", "×", "◉", "○", "●", "×", "○", "●", "●"] },
                    { prop: "Ozone / Weather", row: ["×", "×", "○", "●", "◉", "●", "●", "●", "●", "○", "●"] },
                    { prop: "Flame Resistance", row: ["×", "×", "×", "×", "◉", "○", "●", "×", "◉", "×", "●"] },
                    { prop: "Electrical Resistance", row: ["●", "●", "○", "●", "○", "●", "○", "●", "○", "○", "●"] },
                    { prop: "Abrasion Resistance", row: ["●", "●", "◉", "◉", "●", "×", "◉", "○", "◉", "●", "○"] },
                    { prop: "Compression Set", row: ["●", "◉", "◉", "●", "◉", "●", "●", "◉", "◉", "●", "●"] },
                    { prop: "Chemical Resistance", row: ["○", "○", "◉", "◉", "◉", "○", "●", "◉", "◉", "◉", "●"] },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-semibold text-gray-800 whitespace-nowrap">{row.prop}</td>
                      {row.row.map((val, j) => (
                        <td key={j} className="px-3 py-3 text-center text-base">{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 text-xs text-gray-500 flex flex-wrap gap-6 justify-center">
                <span><strong className="text-gray-800">●</strong> Excellent</span>
                <span><strong className="text-gray-800">◉</strong> Good</span>
                <span><strong className="text-gray-800">○</strong> Fair</span>
                <span><strong className="text-gray-800">×</strong> Poor</span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-5">Material Selection Scenarios</h3>
            <Accordion type="single" collapsible className="w-full">
              {[
                {
                  q: "Choosing Between NBR and Viton FKM",
                  a: "Both offer excellent oil resistance, but FKM vastly outperforms NBR at high temperatures (up to 230°C vs NBR's 120°C) and handles a broader range of harsh chemicals. Choose NBR for standard hydraulic/oil applications to save cost; specify FKM for high-temperature automotive, aerospace, or extreme chemical environments."
                },
                {
                  q: "When to Specify Silicone Over EPDM",
                  a: "EPDM is excellent for outdoor weathering and water/steam up to 150°C. Silicone is required when temperatures exceed 150°C (up to 230°C) or drop extreme-low (−60°C). Silicone is standard for FDA/pharma applications due to its purity, though it suffers from poor abrasion resistance vs EPDM."
                },
                {
                  q: "Natural Rubber vs SBR — When Abrasion Matters Most",
                  a: "Natural Rubber (NR) provides superior tensile strength, elasticity, and tear resistance vs synthetic SBR. For mining chute liners or heavy wear, NR is unmatched. SBR is a more economical general-purpose substitute where extreme physical properties aren't required."
                },
                {
                  q: "When to Specify HNBR",
                  a: "Hydrogenated NBR (HNBR) is NBR with dramatically improved heat and ozone resistance. Use when standard NBR is inadequate for the temperature (up to 150°C) or ozone environment, but FKM is overkill. Common in automotive timing belts and oil field seals."
                },
              ].map((item, i) => (
                <AccordionItem key={i} value={`prop-${i}`} className="border-gray-200">
                  <AccordionTrigger className="text-base font-semibold text-gray-800 hover:text-[#1A7FC1]">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* ─────────────────────────────────────────────── */}
          {/* 2. TEMPERATURE RANGE CHART */}
          {/* ─────────────────────────────────────────────── */}
          <section ref={setRef("temperature-range")} id="temperature-range" className="scroll-mt-24">
            <SectionHeader num={2} title="Temperature Range Chart" />
            <p className="text-gray-600 mb-8 leading-relaxed">
              Operating temperature is the primary limiting factor for elastomeric seals. The bars below represent the continuous operating range for each material. Hover to see exact values.
            </p>

            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 md:p-8 overflow-x-auto mb-6">
              <div className="min-w-[820px]">
                {/* Vertical column chart: rubber types as columns, bars growing upward */}
                <div className="flex items-end gap-4 h-[340px] border-b border-gray-300 relative">
                  {/* Horizontal gridlines */}
                  {[-80, -40, 0, 60, 120, 180, 240].map(v => {
                    const total = 320;
                    const bottomPct = ((v + 80) / total) * 100;
                    return (
                      <div key={v} className="absolute left-0 right-0 border-t border-dashed border-gray-200 flex items-center" style={{ bottom: `${bottomPct}%` }}>
                        <span className="text-[10px] text-gray-400 font-medium -translate-y-1/2 bg-gray-50 pr-1">{v}°C</span>
                      </div>
                    );
                  })}
                  {[
                    { name: "Natural Rubber (NR)", min: -55, max: 80 },
                    { name: "SBR", min: -50, max: 100 },
                    { name: "Nitrile (NBR)", min: -35, max: 120 },
                    { name: "Neoprene (CR)", min: -35, max: 120 },
                    { name: "Butyl (IIR)", min: -45, max: 120 },
                    { name: "HNBR", min: -40, max: 150 },
                    { name: "Hypalon (CSM)", min: -40, max: 120 },
                    { name: "EPDM", min: -45, max: 150 },
                    { name: "Viton (FKM)", min: -20, max: 200 },
                    { name: "FFKM", min: -20, max: 200 },
                    { name: "Silicone (VMQ)", min: -60, max: 230 },
                  ].map((item, i) => {
                    const total = 320; // -80 to +240
                    const bottomPct = ((item.min + 80) / total) * 100;
                    const heightPct = ((item.max - item.min) / total) * 100;
                    const blues = ["#0D2B4E", "#0F5F96", "#1A7FC1", "#1A7FC1", "#2A95D8", "#2A95D8", "#4AABDE", "#4AABDE", "#6CC0E8", "#8ACFEE", "#A8DEF4"];
                    return (
                      <div key={i} className="flex-1 h-full relative flex flex-col justify-end items-center group">
                        <div
                          className="w-8 md:w-10 rounded-t-md cursor-default relative"
                          style={{ height: `${heightPct}%`, background: blues[i] }}
                          title={`${item.min}°C to ${item.max}°C`}
                        >
                          <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-gray-600 whitespace-nowrap">{item.max}°</span>
                          <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-semibold text-gray-600 whitespace-nowrap">{item.min}°</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {/* Column labels */}
                <div className="flex gap-4 mt-8">
                  {[
                    "Natural Rubber (NR)", "SBR", "Nitrile (NBR)", "Neoprene (CR)", "Butyl (IIR)", "HNBR",
                    "Hypalon (CSM)", "EPDM", "Viton (FKM)", "FFKM", "Silicone (VMQ)",
                  ].map((name, i) => (
                    <div key={i} className="flex-1 text-center text-[10px] md:text-xs font-semibold text-gray-700 leading-tight">
                      {name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              <strong className="text-gray-700">Note:</strong> Values represent continuous operating limits for standard compounds. Intermittent or short-duration peak limits are typically 10–20°C higher. Special compounding can extend these ranges. Always specify your exact duty cycle when requesting a grade recommendation.
            </p>
          </section>

          {/* ─────────────────────────────────────────────── */}
          {/* 3. CHEMICAL RESISTANCE GUIDE */}
          {/* ─────────────────────────────────────────────── */}
          <section ref={setRef("chemical-resistance")} id="chemical-resistance" className="scroll-mt-24">
            <SectionHeader num={3} title="Chemical Resistance Guide" />
            <p className="text-gray-600 mb-8 leading-relaxed">
              Chemical compatibility prevents seal degradation, swelling, or failure. This matrix covers common industrial fluids and chemicals across 12 rubber grades.
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-6" style={{ WebkitOverflowScrolling: 'touch' }}>
              <table className="w-full text-xs text-left" style={{ minWidth: '1100px' }}>
                <thead style={{ background: '#1A7FC1' }}>
                  <tr>
                    <th className="px-4 py-4 text-white font-bold sticky left-0 z-10" style={{ background: '#1A7FC1', minWidth: '160px' }}>Chemical / Fluid</th>
                    {RUBBER_TYPES.map(r => (
                      <th key={r} className="px-2 py-4 text-white font-bold text-center whitespace-nowrap">{r}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { chem: "Petroleum Oils", data: ["×", "×", "✓", "×", "○", "△", "✓", "×", "○", "✓", "✓"] },
                    { chem: "Aromatic Fuels", data: ["×", "×", "○", "×", "△", "△", "✓", "×", "△", "○", "✓"] },
                    { chem: "Water (Hot) & Steam", data: ["△", "○", "✓", "○", "○", "○", "✓", "✓", "○", "○", "✓"] },
                    { chem: "Dilute Acids", data: ["○", "○", "✓", "○", "✓", "○", "✓", "✓", "✓", "✓", "✓"] },
                    { chem: "Concentrated Acids", data: ["×", "×", "○", "△", "○", "×", "✓", "○", "△", "○", "✓"] },
                    { chem: "Alkalis", data: ["○", "○", "✓", "✓", "△", "△", "○", "✓", "✓", "✓", "✓"] },
                    { chem: "Ozone / Weathering", data: ["×", "△", "✓", "○", "✓", "✓", "✓", "✓", "●", "✓", "✓"] },
                    { chem: "Hydraulic Fluids", data: ["×", "×", "✓", "×", "○", "○", "✓", "×", "○", "✓", "✓"] },
                    { chem: "Refrigerants", data: ["✓", "✓", "○", "✓", "✓", "✓", "×", "✓", "✓", "×", "✓"] },
                    { chem: "Food Grade Oils", data: ["×", "△", "✓", "×", "△", "✓", "✓", "×", "△", "✓", "✓"] },
                    { chem: "Ketones / Acetone", data: ["○", "○", "×", "✓", "×", "△", "×", "✓", "×", "×", "✓"] },
                    { chem: "Chlorinated Solvents", data: ["×", "×", "×", "×", "△", "△", "✓", "×", "△", "△", "✓"] },
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-4 py-3 font-semibold text-gray-800 whitespace-nowrap">{row.chem}</td>
                      {row.data.map((val, j) => {
                        const color = val === "✓" || val === "●" ? "#16a34a"
                          : val === "×" ? "#ef4444"
                          : val === "○" ? "#1A7FC1"
                          : "#9ca3af";
                        return (
                          <td key={j} className="px-2 py-3 text-center text-sm font-bold" style={{ color }}>{val}</td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-gray-50 px-5 py-4 rounded-lg border border-gray-200 text-sm text-gray-600 flex flex-wrap gap-x-8 gap-y-2">
              <span className="flex items-center gap-2"><strong className="text-green-600">✓</strong> Excellent</span>
              <span className="flex items-center gap-2"><strong style={{ color: '#1A7FC1' }}>○</strong> Good</span>
              <span className="flex items-center gap-2"><strong className="text-gray-400">△</strong> Fair</span>
              <span className="flex items-center gap-2"><strong className="text-red-500">×</strong> Poor / Not Recommended</span>
            </div>
          </section>

          {/* ─────────────────────────────────────────────── */}
          {/* 4. RUBBER SPECIFICATIONS */}
          {/* ─────────────────────────────────────────────── */}
          <section ref={setRef("rubber-specifications")} id="rubber-specifications" className="scroll-mt-24">
            <SectionHeader num={4} title="Rubber Specifications" />
            <p className="text-gray-600 mb-8 leading-relaxed">
              BRI manufactures to both international standards and custom specifications. Below are the key standards referenced across our product range.
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-8">
              <table className="w-full text-sm text-left">
                <thead style={{ background: '#1A7FC1' }}>
                  <tr>
                    <th className="px-5 py-4 text-white font-bold">Standard</th>
                    <th className="px-5 py-4 text-white font-bold">Scope</th>
                    <th className="px-5 py-4 text-white font-bold">Applicable BRI Grades</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    ["IS 15652", "Electrical insulation rubber mats — Class 0 to Class 4 (1kV–36kV)", "Electrical Insulation Mats"],
                    ["ASTM D2000", "Classification of rubber materials for automotive applications", "NBR, EPDM, Neoprene, Viton FKM"],
                    ["ASTM D412", "Tensile and elongation testing for vulcanised rubber", "All grades"],
                    ["ASTM D2240", "Shore A hardness measurement — durometer method", "All grades"],
                    ["DIN 53516", "Abrasion resistance testing (equivalent to ISO 4649)", "NR/SBR, Skirt-Board, Chute-Lining grades"],
                    ["FDA 21 CFR 177.2600", "Food contact rubber materials — US compliance", "Silicone, EPDM, NR/EPDM food grade"],
                    ["WRAS BS 6920", "Suitability for contact with potable water", "EPDM potable water grade"],
                    ["BS 6853", "Fire performance for railway rolling stock materials", "RailGuard Fire-Retardant Neoprene Series"],
                    ["USP Class VI", "Biological safety for pharmaceutical-contact materials", "Silicone medical grade"],
                    ["EC 1935/2004", "EU food contact materials regulation", "Food-grade NR/EPDM"],
                    ["ASTM D4637", "EPDM sheet used in single-ply roof membrane", "EPDM Waterproof Membrane"],
                    ["IRC:83 / BS 5400", "Elastomeric bearings for bridges", "Natural Rubber Bearing Pad"],
                  ].map(([std, scope, grades], i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-5 py-3 font-bold text-gray-900 whitespace-nowrap">{std}</td>
                      <td className="px-5 py-3 text-gray-600">{scope}</td>
                      <td className="px-5 py-3 text-gray-700 font-medium">{grades}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-3">BRI's NABL-Accredited In-House Laboratory</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                All BRI rubber compounds are tested in our NABL-accredited in-house laboratory before dispatch. NABL accreditation means our test reports carry national recognition and can be submitted to OEM procurement and government project auditors without third-party re-testing.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Shore A Hardness (ASTM D2240)", "Tensile Strength (ASTM D412)", "Elongation at Break", "Compression Set", "Chemical Immersion (ASTM D471)", "Abrasion Resistance (DIN 53516)", "UV/Ozone Aging"].map(t => (
                  <span key={t} className="text-xs px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-600">{t}</span>
                ))}
              </div>
            </div>
          </section>

          {/* ─────────────────────────────────────────────── */}
          {/* 5. HARDNESS (SHORE A) CHART */}
          {/* ─────────────────────────────────────────────── */}
          <section ref={setRef("hardness-chart")} id="hardness-chart" className="scroll-mt-24">
            <SectionHeader num={5} title="Hardness (Shore A) Chart" />
            <p className="text-gray-600 mb-8 leading-relaxed">
              Rubber hardness is measured on the Shore A scale from 0 (very soft) to 100 (very hard). Correct hardness for your application depends on sealing pressure, compression requirements, and whether the part needs to flex or stay rigid.
            </p>

            {/* Visual scale */}
            <div className="rounded-xl border border-gray-200 p-6 bg-gray-50 mb-8">
              <div className="flex gap-0 rounded-full overflow-hidden h-8 mb-3">
                {[
                  { label: "Very Soft", range: "20–40", color: "#BFDBFE" },
                  { label: "Soft", range: "40–55", color: "#93C5FD" },
                  { label: "Medium", range: "55–70", color: "#3B82F6" },
                  { label: "Hard", range: "70–85", color: "#1A7FC1" },
                  { label: "Very Hard", range: "85–100", color: "#0D2B4E" },
                ].map(z => (
                  <div key={z.label} className="flex-1 flex items-center justify-center text-[10px] font-bold text-white" style={{ background: z.color }}>
                    {z.range}
                  </div>
                ))}
              </div>
              <div className="flex text-[10px] text-gray-500 gap-0">
                {["Very Soft", "Soft", "Medium", "Hard", "Very Hard"].map(l => (
                  <div key={l} className="flex-1 text-center">{l}</div>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-8">
              <table className="w-full text-sm text-left">
                <thead style={{ background: '#1A7FC1' }}>
                  <tr>
                    <th className="px-5 py-4 text-white font-bold">Shore A Range</th>
                    <th className="px-5 py-4 text-white font-bold">Typical Applications</th>
                    <th className="px-5 py-4 text-white font-bold">Example BRI Grades</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    ["30–45", "Gaskets and diaphragms requiring high compression, delicate sealing surfaces", "VMQ Silicone soft, NR soft, FDA Silicone"],
                    ["45–60", "General gaskets, pump diaphragms, seals, vibration dampers", "NBR-50, EPDM-50, NR-50, Potable Water EPDM"],
                    ["60–70", "Industrial gaskets, conveyor skirt boards, platform seals", "NBR-60, SBR-60, Neoprene-60, EPDM-60"],
                    ["70–80", "Bearing pads, expansion joints, heavy industrial seals", "NR-70, EPDM-70, NBR-70, FKM-70"],
                    ["80–90", "Chute liners, abrasion-resistant sheets, wear pads, mining", "SBR-80, NR/SBR abrasion, Skirt-Board"],
                    ["90–100", "Roller coverings, hard mechanical parts, high-compression applications", "Custom compounding — enquire for availability"],
                  ].map(([range, apps, grades], i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="px-5 py-3 font-bold text-gray-900">{range}</td>
                      <td className="px-5 py-3 text-gray-600">{apps}</td>
                      <td className="px-5 py-3 text-gray-700 font-medium text-xs">{grades}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-2">Custom Hardness at BRI</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                BRI manufactures most rubber grades across a range of Shore A hardness values. Standard increments: 40, 50, 60, 70 Shore A. Custom values available on minimum order quantity. Specify your required Shore A hardness when submitting an RFQ — our compound technicians will confirm feasibility within 24 hours.
              </p>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

function SectionHeader({ num, title }: { num: number; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-6 pb-4 border-b-2 border-gray-100">
      <span className="flex items-center justify-center w-9 h-9 rounded-xl text-white text-sm font-bold shrink-0" style={{ background: '#1A7FC1' }}>
        {num}
      </span>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h2>
    </div>
  );
}
