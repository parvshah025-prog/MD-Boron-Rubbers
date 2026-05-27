import { useParams, Link } from "wouter";
import { industries } from "@/data/industries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ChevronRight, ArrowRight, CheckCircle2 } from "lucide-react";
import NotFound from "./not-found";

export function IndustryPage() {
  const { slug } = useParams();
  const industry = industries.find(i => i.slug === slug);

  if (!industry) return <NotFound />;

  return (
    <div className="flex flex-col w-full bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-bri-dark to-bri-primary py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-white">
          <div className="flex items-center gap-2 text-sm text-gray-300 mb-6 font-medium">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span>Industries</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-white">{industry.name}</span>
          </div>
          
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold font-sans mb-6 leading-tight">
              Rubber Solutions for {industry.name}
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Precision-engineered elastomer grades meeting strict regulatory and performance requirements for {industry.name.toLowerCase()} applications.
            </p>
            <Link href="/contact">
              <Button className="bg-bri-teal hover:bg-[#00998d] text-white rounded-full font-semibold px-8 h-12" data-testid="industry-hero-quote">
                Request Quote for {industry.name}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
          
          {/* Left Content */}
          <div className="flex flex-col gap-16">
            
            {/* Products Grid */}
            <div>
              <h2 className="text-3xl font-bold text-bri-navy mb-8">Engineered Grades</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {industry.products.map((prod, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-xl border border-gray-border shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-bri-navy mb-4">{prod.name}</h3>
                    <div className="flex flex-col gap-3 mb-6 text-sm">
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Temp Range</span>
                        <span className="font-semibold text-bri-navy">{prod.tempRange}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Compliance</span>
                        <span className="font-semibold text-bri-navy">{prod.compliance.join(", ")}</span>
                      </div>
                      <div className="flex flex-col pt-1">
                        <span className="text-gray-500 mb-1">Key Applications</span>
                        <div className="flex flex-wrap gap-1">
                          {prod.applications.map((app, i) => (
                            <span key={i} className="text-xs bg-bri-sky text-bri-primary px-2 py-1 rounded">
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications List */}
            <div>
              <h2 className="text-3xl font-bold text-bri-navy mb-8">Key Applications</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {industry.applications.map((app, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-white p-4 rounded-lg border border-gray-100">
                    <span className="text-2xl font-bold text-gray-200 w-10 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-semibold text-bri-navy">{app}</span>
                  </div>
                ))}
              </div>
            </div>
            
          </div>

          {/* Right Sidebar - Mini RFQ */}
          <div className="relative">
            <div className="sticky top-24 bg-white rounded-xl border border-gray-border shadow-lg p-6">
              <h3 className="text-xl font-bold text-bri-navy mb-2">Quick Quote</h3>
              <p className="text-sm text-gray-600 mb-6">Need a specific grade for {industry.name}? Let us know.</p>
              
              <form className="flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
                <div>
                  <label className="text-sm font-semibold text-bri-navy block mb-1">Industry</label>
                  <Input value={industry.name} disabled className="bg-gray-100 text-gray-600 border-gray-200" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-bri-navy block mb-1">Name</label>
                  <Input placeholder="Your Name" className="focus-visible:ring-bri-primary" data-testid="mini-rfq-name" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-bri-navy block mb-1">Email</label>
                  <Input type="email" placeholder="Your Email" className="focus-visible:ring-bri-primary" data-testid="mini-rfq-email" />
                </div>
                <div>
                  <label className="text-sm font-semibold text-bri-navy block mb-1">Requirement</label>
                  <Textarea placeholder="Describe your specification..." className="resize-none min-h-[100px] focus-visible:ring-bri-primary" data-testid="mini-rfq-req" />
                </div>
                <Button className="w-full bg-bri-primary hover:bg-bri-primary-dark text-white mt-2" data-testid="mini-rfq-submit">
                  Send Request
                </Button>
              </form>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <CheckCircle2 className="w-4 h-4 text-bri-teal" /> ISO Certified
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="w-4 h-4 text-bri-teal" /> 24hr Response Time
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
