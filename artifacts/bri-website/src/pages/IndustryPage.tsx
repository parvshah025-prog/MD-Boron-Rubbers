import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { industries } from "@/data/industries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ChevronRight, CheckCircle2, ExternalLink } from "lucide-react";
import NotFound from "./not-found";

export function IndustryPage() {
  const { slug } = useParams();
  const industry = industries.find(i => i.slug === slug);

  useEffect(() => {
    if (industry?.externalUrl) {
      window.location.href = industry.externalUrl;
    }
  }, [industry]);

  if (!industry) return <NotFound />;

  if (industry.externalUrl) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-6" style={{ background: '#E8F4FD' }}>
          <ExternalLink className="w-8 h-8" style={{ color: '#1A7FC1' }} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">{industry.name}</h1>
        <p className="text-gray-500 mb-6 max-w-md">
          This section is available on our dedicated portal. You are being redirected...
        </p>
        <a href={industry.externalUrl} target="_blank" rel="noopener noreferrer">
          <Button className="text-white font-semibold px-6 h-11 rounded-full" style={{ background: '#1A7FC1' }}>
            Go to {industry.externalUrl.replace(/https?:\/\//, '')} <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full bg-gray-50 min-h-screen">
      {/* Hero */}
      <section
        className="w-full relative overflow-hidden"
        style={{ minHeight: '420px' }}
      >
        {/* Background image */}
        {industry.heroImage && (
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${industry.heroImage})` }}
          />
        )}
        {/* Layered dark overlay — left side darker for text legibility, right side shows image */}
        <div
          className="absolute inset-0"
          style={{
            background: industry.heroImage
              ? 'linear-gradient(105deg, rgba(7,9,15,0.92) 40%, rgba(7,9,15,0.55) 70%, rgba(7,9,15,0.25) 100%)'
              : '#07090f',
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-28 text-white">
          <div className="flex items-center gap-2 text-xs mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Industries</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/70">{industry.name}</span>
          </div>

          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-4" style={{ color: '#4AABDE' }}>Industry Solutions</p>
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold font-sans mb-6 leading-tight">
              Rubber Solutions<br />for {industry.name}
            </h1>
            <p className="text-lg mb-8" style={{ color: 'rgba(255,255,255,0.7)' }}>
              {industry.description || `Precision-engineered elastomer grades meeting strict regulatory and performance requirements for ${industry.name.toLowerCase()} applications.`}
            </p>
            <Link href="/contact">
              <Button
                className="text-white rounded-full font-semibold px-8 h-12 shadow-lg"
                style={{ background: '#1A7FC1' }}
                data-testid="industry-hero-quote"
              >
                Request Quote for {industry.name}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">

          {/* Left */}
          <div className="flex flex-col gap-16">

            {/* Product Cards */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Engineered Grades</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {industry.products.map((prod, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                    {prod.slug ? (
                      <Link href={`/products/${prod.slug}`}>
                        <h3 className="text-lg font-bold text-gray-900 mb-4 hover:text-[#1A7FC1] transition-colors cursor-pointer">{prod.name}</h3>
                      </Link>
                    ) : (
                      <h3 className="text-lg font-bold text-gray-900 mb-4">{prod.name}</h3>
                    )}
                    <div className="flex flex-col gap-3 mb-5 text-sm">
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-400">Temp Range</span>
                        <span className="font-semibold text-gray-800">{prod.tempRange}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-400">Compliance</span>
                        <span className="font-semibold text-gray-800 text-right">{prod.compliance.join(", ")}</span>
                      </div>
                      <div className="flex flex-col pt-1">
                        <span className="text-gray-400 mb-2">Key Applications</span>
                        <div className="flex flex-wrap gap-1.5">
                          {prod.applications.map((app, i) => (
                            <span key={i} className="text-xs px-2 py-1 rounded-md font-medium"
                              style={{ background: '#E8F4FD', color: '#1A7FC1' }}>
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <Link href={`/contact?product=${encodeURIComponent(prod.name)}`}
                      className="text-sm font-semibold inline-flex items-center gap-1" style={{ color: '#1A7FC1' }}>
                      Request Quote →
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications */}
            {industry.applications.length > 0 && (
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Applications</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {industry.applications.map((app, idx) => (
                    <div key={idx} className="flex items-center gap-4 bg-white p-4 rounded-lg border border-gray-100">
                      <span className="text-2xl font-bold text-gray-200 w-10 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-semibold text-gray-800">{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right — Mini RFQ */}
          <div className="relative">
            <div className="sticky top-24 bg-white rounded-xl border border-gray-200 shadow-lg p-6">
              <div className="w-full h-1 rounded-t-lg -mt-6 -mx-6 mb-6" style={{ background: '#1A7FC1', width: 'calc(100% + 48px)' }} />
              <h3 className="text-xl font-bold text-gray-900 mb-2">Quick Quote</h3>
              <p className="text-sm text-gray-500 mb-6">Need a specific grade for {industry.name}?</p>

              <form className="flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
                <div>
                  <label className="text-xs font-semibold text-gray-600 block mb-1.5">Industry</label>
                  <Input value={industry.name} disabled className="bg-gray-50 text-gray-500 border-gray-200 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 block mb-1.5">Name *</label>
                  <Input placeholder="Your Name" className="text-sm" data-testid="mini-rfq-name" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 block mb-1.5">Email *</label>
                  <Input type="email" placeholder="your@email.com" className="text-sm" data-testid="mini-rfq-email" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-600 block mb-1.5">Requirement *</label>
                  <Textarea placeholder="Grade, thickness, quantity, application..." className="resize-none min-h-[90px] text-sm" data-testid="mini-rfq-req" />
                </div>
                <Button className="w-full text-white font-semibold mt-1" style={{ background: '#1A7FC1' }} data-testid="mini-rfq-submit">
                  Send Request
                </Button>
              </form>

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
