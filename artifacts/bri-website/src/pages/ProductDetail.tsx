import { useParams, Link } from "wouter";
import { ChevronRight, Download, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getProductBySlug, allProducts } from "@/data/products";
import { getProductDetail } from "@/data/productDetails";
import NotFound from "./not-found";

const DATASHEET_URL = `${import.meta.env.BASE_URL}datasheets/BRI-Product-Datasheet.pdf`;

export function ProductDetail() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;
  const detail = slug ? getProductDetail(slug) : undefined;

  if (!product) return <NotFound />;

  const related = (detail?.relatedProducts || [])
    .map(s => allProducts.find(p => p.slug === s))
    .filter(Boolean) as typeof allProducts;

  return (
    <div className="flex flex-col w-full bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="w-full py-14 md:py-20" style={{ background: '#07090f' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/products" className="hover:text-white transition-colors">Products</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/70">{detail?.breadcrumbName || product.name}</span>
          </div>

          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-md inline-block mb-4"
            style={{ background: 'rgba(26,127,193,0.15)', color: '#5CB4EA' }}>
            {product.industryName}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 max-w-4xl leading-tight">
            {detail?.h1 || product.name}
          </h1>
          {detail?.heroSubheadline && (
            <p className="text-base md:text-lg max-w-3xl mb-8" style={{ color: 'rgba(255,255,255,0.6)' }}>
              {detail.heroSubheadline}
            </p>
          )}

          <div className="flex flex-wrap gap-4">
            <Link href={`/contact?product=${encodeURIComponent(product.name)}`}>
              <Button className="text-white font-semibold px-8 h-12 rounded-full" style={{ background: '#1A7FC1' }} data-testid="btn-hero-quote">
                Get Quote
              </Button>
            </Link>
            {product.hasPdf && (
              <a href={DATASHEET_URL} download target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-white/30 text-white bg-transparent hover:bg-white/10 font-semibold px-8 h-12 rounded-full" data-testid="btn-hero-datasheet">
                  <Download className="w-4 h-4 mr-2" /> Download Datasheet
                </Button>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Spec chips strip */}
      <div className="w-full border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex flex-wrap gap-6">
          <SpecChip label="Temp Range" value={product.tempRange} />
          <SpecChip label="Thickness" value={product.thickness} />
          {product.hardness && <SpecChip label="Hardness" value={product.hardness} />}
          <SpecChip label="Key Resistance" value={product.resistance} />
        </div>
      </div>

      {/* Main content */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
          <div className="flex flex-col gap-14">
            {/* Overview */}
            {detail?.overview && (
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-5">Overview</h2>
                <p className="text-gray-600 leading-relaxed">{detail.overview}</p>
              </div>
            )}

            {/* Key Benefits */}
            {detail?.keyBenefits && detail.keyBenefits.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Key Benefits</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {detail.keyBenefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-3 bg-white p-4 rounded-lg border border-gray-100">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: '#1A7FC1' }} />
                      <span className="text-sm text-gray-700 leading-relaxed">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Spec Tables */}
            {detail?.specTables?.map((table, ti) => (
              <div key={ti}>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">{table.title}</h2>
                <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                  <table className="w-full text-xs md:text-sm text-left min-w-[500px]">
                    <thead style={{ background: '#1A7FC1' }}>
                      <tr>
                        {table.columns.map((c, ci) => (
                          <th key={ci} className="px-4 py-3 text-white font-bold whitespace-nowrap">{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {table.rows.map((row, ri) => (
                        <tr key={ri} className={ri % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                          {row.map((cell, ci) => (
                            <td key={ci} className={`px-4 py-3 ${ci === 0 ? "font-semibold text-gray-800" : "text-gray-600"}`}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            {/* Applications */}
            {detail?.applications && detail.applications.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Applications</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {detail.applications.map((app, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-white p-4 rounded-lg border border-gray-100">
                      <span className="text-2xl font-bold text-gray-200 w-10 shrink-0">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="font-semibold text-gray-800 text-sm">{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {detail?.certifications && detail.certifications.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Certifications & Standards Compliance</h2>
                <div className="flex flex-wrap gap-2">
                  {detail.certifications.map((c, i) => (
                    <span key={i} className="text-sm px-4 py-2 rounded-full font-medium border border-gray-200 bg-white text-gray-700">{c}</span>
                  ))}
                </div>
              </div>
            )}

            {/* FAQs */}
            {detail?.faqs && detail.faqs.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="w-full">
                  {detail.faqs.map((item, i) => (
                    <AccordionItem key={i} value={`faq-${i}`} className="border-gray-200">
                      <AccordionTrigger className="text-base font-semibold text-gray-800 hover:text-[#1A7FC1] text-left">{item.q}</AccordionTrigger>
                      <AccordionContent className="text-gray-600 leading-relaxed">{item.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            )}

            {/* Related Products */}
            {related.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Related Products</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {related.map(rp => (
                    <Link key={rp.slug} href={`/products/${rp.slug}`}
                      className="block bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded-md inline-block mb-2"
                        style={{ background: '#E8F4FD', color: '#1A7FC1' }}>
                        {rp.industryName}
                      </span>
                      <h3 className="font-bold text-gray-900 text-sm leading-snug">{rp.name}</h3>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right — Get Quote sidebar */}
          <div className="relative">
            <div className="sticky top-24 bg-white rounded-xl border border-gray-200 shadow-lg p-6">
              <div className="w-full h-1 rounded-t-lg -mt-6 -mx-6 mb-6" style={{ background: '#1A7FC1', width: 'calc(100% + 48px)' }} />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Get a Quote</h3>
              <p className="text-sm text-gray-500 mb-6">Request pricing and availability for {product.name}.</p>
              <Link href={`/contact?product=${encodeURIComponent(product.name)}`}>
                <Button className="w-full text-white font-semibold h-11" style={{ background: '#1A7FC1' }} data-testid="btn-sidebar-quote">
                  Get Quote
                </Button>
              </Link>
              {product.hasPdf && (
                <a href={DATASHEET_URL} download target="_blank" rel="noopener noreferrer" className="block mt-3">
                  <Button variant="outline" className="w-full border-gray-200 text-gray-600 font-semibold h-11" data-testid="btn-sidebar-datasheet">
                    <Download className="w-4 h-4 mr-2" /> Download Datasheet
                  </Button>
                </a>
              )}
              <div className="mt-5 pt-5 border-t border-gray-100 flex flex-col gap-2">
                {['ISO 9001 Certified', 'NABL Accredited Lab', '24hr Response Time'].map(t => (
                  <div key={t} className="flex items-center gap-2 text-xs text-gray-500">
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: '#1A7FC1' }} />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SpecChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] text-gray-400 uppercase tracking-wider mb-0.5">{label}</span>
      <span className="text-sm font-semibold text-gray-800">{value}</span>
    </div>
  );
}
