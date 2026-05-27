import { useParams, Link } from "wouter";
import { FileText, ArrowRight, ChevronRight } from "lucide-react";
import { technicalResources } from "@/data/technicalResources";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import NotFound from "./not-found";
import { Button } from "react-day-picker";

export function TechnicalResourceDetail() {
  const { slug } = useParams();
  const resource = technicalResources.find(r => r.slug === slug);

  if (!resource) return <NotFound />;

  return (
    <div className="flex flex-col w-full bg-white min-h-screen">
      {/* Top Header */}
      <div className="border-b border-gray-border bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center gap-2 text-sm text-gray-500 font-medium">
          <Link href="/" className="hover:text-bri-primary">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/technical-resources" className="hover:text-bri-primary">Technical Resources</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-bri-navy">{resource.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 py-12 flex flex-col md:flex-row gap-12">
        {/* Left Sidebar */}
        <aside className="w-full md:w-[280px] shrink-0">
          <div className="sticky top-24 rounded-xl border border-gray-border overflow-hidden bg-white shadow-sm">
            <div className="bg-bri-primary text-white p-4 font-bold">
              All Resources
            </div>
            <div className="flex flex-col">
              {technicalResources.map(res => {
                const isActive = res.slug === slug;
                return (
                  <Link 
                    key={res.id} 
                    href={`/technical-resources/${res.slug}`}
                    className={`flex items-center gap-3 p-4 border-b border-gray-100 last:border-0 transition-colors text-sm ${
                      isActive ? 'bg-bri-sky text-bri-primary font-bold' : 'text-gray-600 hover:bg-gray-50 hover:text-bri-navy'
                    }`}
                  >
                    <FileText className={`w-4 h-4 ${isActive ? 'text-bri-primary' : 'text-gray-400'}`} />
                    {res.title}
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Content */}
        <main className="flex-1 min-w-0 pb-20">
          <h1 className="text-3xl md:text-4xl font-bold font-sans text-bri-navy mb-6">{resource.title}</h1>
          
          {resource.id === "rubber-properties" && (
            <div className="prose max-w-none prose-blue">
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Selecting the right elastomer involves balancing numerous physical, mechanical, and chemical properties. This guide compares the most common industrial rubber grades across critical performance metrics to help you make an informed engineering decision.
              </p>

              <h2 className="text-2xl font-bold text-bri-navy mb-6">General Property Comparison</h2>
              <div className="overflow-x-auto mb-12 rounded-xl border border-gray-border shadow-sm">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-bri-navy text-xs uppercase font-bold border-b border-gray-border">
                    <tr>
                      <th className="px-6 py-4">Property</th>
                      <th className="px-6 py-4">NR</th>
                      <th className="px-6 py-4">SBR</th>
                      <th className="px-6 py-4">NBR</th>
                      <th className="px-6 py-4">EPDM</th>
                      <th className="px-6 py-4">Neoprene</th>
                      <th className="px-6 py-4">Silicone</th>
                      <th className="px-6 py-4">Viton FKM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { prop: "Temperature Range", row: ["○", "○", "◉", "●", "◉", "●", "●"] },
                      { prop: "Oil Resistance", row: ["×", "×", "●", "×", "◉", "○", "●"] },
                      { prop: "Ozone/Weather", row: ["×", "×", "○", "●", "◉", "●", "●"] },
                      { prop: "Flame Resistance", row: ["×", "×", "×", "×", "◉", "○", "●"] },
                      { prop: "Electrical Resistance", row: ["●", "●", "○", "●", "○", "●", "○"] },
                      { prop: "Abrasion Resistance", row: ["●", "●", "◉", "◉", "●", "×", "◉"] },
                      { prop: "Compression Set", row: ["●", "◉", "◉", "●", "◉", "●", "●"] },
                      { prop: "Chemical Resistance", row: ["○", "○", "◉", "◉", "◉", "○", "●"] },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-semibold text-bri-navy whitespace-nowrap">{row.prop}</td>
                        {row.row.map((val, j) => (
                          <td key={j} className="px-6 py-4 text-center text-lg">{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="bg-gray-50 px-6 py-3 border-t border-gray-border text-xs text-gray-500 flex gap-6 justify-center">
                  <span><strong className="text-bri-navy text-sm">●</strong> Excellent</span>
                  <span><strong className="text-bri-navy text-sm">◉</strong> Good</span>
                  <span><strong className="text-bri-navy text-sm">○</strong> Fair</span>
                  <span><strong className="text-bri-navy text-sm">×</strong> Poor</span>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-bri-navy mb-6 mt-12">Material Selection Scenarios</h2>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-gray-200">
                  <AccordionTrigger className="text-lg font-semibold text-bri-navy hover:text-bri-primary">Choosing Between NBR and Viton FKM</AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed pt-2 pb-4">
                    Both Nitrile (NBR) and Viton (FKM) offer excellent oil resistance, but FKM vastly outperforms NBR at high temperatures (up to 200°C vs NBR's 120°C) and handles a broader range of harsh chemicals. Choose NBR for standard hydraulic/oil applications to save costs, but specify FKM for high-temperature automotive, aerospace, or extreme chemical environments.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-gray-200">
                  <AccordionTrigger className="text-lg font-semibold text-bri-navy hover:text-bri-primary">When to Specify Silicone Over EPDM</AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed pt-2 pb-4">
                    While EPDM is excellent for outdoor weathering, UV, and water/steam applications up to 150°C, Silicone is required when temperatures exceed this (up to 230°C) or drop extreme low (-60°C). Silicone is also the standard for FDA/pharma applications due to its purity, though it suffers from poor physical strength and abrasion resistance compared to EPDM.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-gray-200">
                  <AccordionTrigger className="text-lg font-semibold text-bri-navy hover:text-bri-primary">Natural Rubber vs SBR — When Abrasion Matters Most</AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed pt-2 pb-4">
                    Natural Rubber (NR) provides superior tensile strength, elasticity, and tear resistance compared to synthetic SBR. For mining chute liners or heavy wear applications, NR is unmatched. SBR is often used as a more economical, general-purpose substitute when extreme dynamic physical properties aren't strictly required.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          )}

          {resource.id === "temperature-range" && (
            <div className="prose max-w-none">
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Operating temperature is often the primary limiting factor for elastomeric seals. This chart illustrates the functional continuous operating temperature ranges for common industrial rubber materials.
              </p>

              <div className="bg-gray-50 rounded-xl border border-gray-border p-8 mb-10 overflow-x-auto">
                <div className="min-w-[700px]">
                  {/* Chart header axis */}
                  <div className="flex justify-between text-xs font-bold text-gray-400 mb-4 border-b border-gray-200 pb-2 relative">
                    <span className="absolute left-0">-100°C</span>
                    <span className="absolute left-[20%]">-20°C</span>
                    <span className="absolute left-[50%] absolute-center">100°C</span>
                    <span className="absolute left-[80%]">200°C</span>
                    <span className="absolute right-0">300°C</span>
                    <div className="h-4 w-full"></div>
                  </div>
                  
                  {/* Chart rows */}
                  <div className="flex flex-col gap-4 relative py-2">
                    {/* Vertical grid lines */}
                    <div className="absolute inset-0 flex justify-between pointer-events-none opacity-10">
                      <div className="w-px h-full bg-black"></div>
                      <div className="w-px h-full bg-black ml-[20%] absolute"></div>
                      <div className="w-px h-full bg-black left-[50%] absolute"></div>
                      <div className="w-px h-full bg-black left-[80%] absolute"></div>
                      <div className="w-px h-full bg-black right-0 absolute"></div>
                    </div>

                    {[
                      { name: "Natural Rubber (NR)", min: -55, max: 80, color: "bg-amber-500" },
                      { name: "SBR", min: -50, max: 100, color: "bg-orange-500" },
                      { name: "Nitrile (NBR)", min: -35, max: 120, color: "bg-blue-500" },
                      { name: "Neoprene (CR)", min: -35, max: 120, color: "bg-teal-500" },
                      { name: "Butyl (IIR)", min: -45, max: 120, color: "bg-purple-500" },
                      { name: "Hypalon (CSM)", min: -40, max: 120, color: "bg-indigo-500" },
                      { name: "EPDM", min: -45, max: 150, color: "bg-cyan-500" },
                      { name: "Viton (FKM)", min: -20, max: 200, color: "bg-red-500" },
                      { name: "Silicone (VMQ)", min: -60, max: 230, color: "bg-rose-400" },
                    ].map((item, i) => {
                      // Scale mapping roughly: -100 to 300 is 400 total units
                      const totalSpan = 400;
                      const leftPercent = ((item.min + 100) / totalSpan) * 100;
                      const widthPercent = ((item.max - item.min) / totalSpan) * 100;

                      return (
                        <div key={i} className="flex items-center text-sm group relative h-8">
                          <div className="w-[140px] font-semibold text-bri-navy shrink-0">{item.name}</div>
                          <div className="flex-1 relative h-5 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className={`absolute top-0 bottom-0 rounded-full ${item.color} shadow-sm group-hover:brightness-110 transition-all flex items-center justify-center`}
                              style={{ left: `${leftPercent}%`, width: `${widthPercent}%` }}
                            >
                              <span className="text-[10px] text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                {item.min}° to {item.max}°C
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-bri-navy mb-3">How to read this chart</h3>
              <p className="text-gray-600">
                The colored bars represent the continuous operating temperature range for standard compounds. Note that special compounding can extend these limits slightly (e.g., high-temp NBR formulations). Short-term or intermittent exposure limits may be higher than the continuous limits shown here.
              </p>
            </div>
          )}

          {resource.id === "chemical-resistance" && (
            <div className="prose max-w-none">
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Chemical compatibility is critical for preventing seal degradation, swelling, or failure. This matrix covers common industrial fluids and chemicals.
              </p>

              <div className="overflow-x-auto mb-8 rounded-xl border border-gray-border shadow-sm">
                <table className="w-full text-sm text-left">
                  <thead className="bg-bri-navy text-white text-xs uppercase font-bold">
                    <tr>
                      <th className="px-4 py-4 min-w-[180px]">Chemical / Fluid</th>
                      <th className="px-4 py-4 text-center">NR</th>
                      <th className="px-4 py-4 text-center">NBR</th>
                      <th className="px-4 py-4 text-center">EPDM</th>
                      <th className="px-4 py-4 text-center">Neoprene</th>
                      <th className="px-4 py-4 text-center">Silicone</th>
                      <th className="px-4 py-4 text-center">Viton FKM</th>
                      <th className="px-4 py-4 text-center">Butyl</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {[
                      { chem: "Petroleum Oils", data: ["×", "✓", "×", "○", "△", "✓", "×"] },
                      { chem: "Aromatic Fuels", data: ["×", "○", "×", "×", "×", "✓", "×"] },
                      { chem: "Water (Hot) & Steam", data: ["△", "○", "✓", "○", "○", "✓", "✓"] },
                      { chem: "Dilute Acids", data: ["○", "○", "✓", "✓", "○", "✓", "✓"] },
                      { chem: "Concentrated Acids", data: ["×", "×", "○", "△", "×", "✓", "○"] },
                      { chem: "Alkalis", data: ["○", "○", "✓", "✓", "△", "○", "✓"] },
                      { chem: "Ozone/Weathering", data: ["×", "△", "✓", "✓", "✓", "✓", "✓"] },
                      { chem: "Hydraulic Fluids (Phosphate)", data: ["×", "×", "✓", "×", "○", "×", "✓"] },
                      { chem: "Refrigerants (Ammonia)", data: ["✓", "✓", "✓", "✓", "×", "×", "✓"] },
                      { chem: "Food Grade Oils", data: ["×", "✓", "×", "△", "✓", "✓", "×"] },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-semibold text-gray-800">{row.chem}</td>
                        {row.data.map((val, j) => {
                          let colorClass = "text-gray-400";
                          if (val === "✓") colorClass = "text-green-600 font-bold";
                          if (val === "×") colorClass = "text-red-500 font-bold";
                          if (val === "○") colorClass = "text-blue-600 font-bold";
                          
                          return <td key={j} className={`px-4 py-3 text-center text-lg ${colorClass}`}>{val}</td>
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-gray-50 px-6 py-4 rounded-lg border border-gray-border text-sm text-gray-600 flex flex-wrap gap-x-8 gap-y-2">
                <span className="flex items-center gap-2"><strong className="text-green-600 text-lg">✓</strong> Excellent — Recommended</span>
                <span className="flex items-center gap-2"><strong className="text-blue-600 text-lg">○</strong> Good — Minor effect</span>
                <span className="flex items-center gap-2"><strong className="text-gray-500 text-lg">△</strong> Fair — Moderate effect</span>
                <span className="flex items-center gap-2"><strong className="text-red-500 text-lg">×</strong> Poor — Not recommended</span>
              </div>
            </div>
          )}

          {!resource.isFull && (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm mb-4">
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
              <h2 className="text-2xl font-bold text-bri-navy mb-2">Document Coming Soon</h2>
              <p className="text-gray-500 max-w-md mx-auto mb-6">
                Our engineering team is currently updating this technical resource. Check back soon for the latest specifications.
              </p>
              <Link href="/contact">
                <Button className="bg-bri-primary hover:bg-bri-primary-dark text-white rounded-full">
                  Request Info Directly
                </Button>
              </Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
