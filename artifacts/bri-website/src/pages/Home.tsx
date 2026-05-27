import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2, 
  FlaskConical, 
  ShieldCheck, 
  Users, 
  HeadphonesIcon, 
  Phone,
  ArrowRight,
  Factory,
  Train,
  Plane,
  Pickaxe,
  Droplets,
  Settings,
  Pill,
  Radiation
} from "lucide-react";
import { industries } from "@/data/industries";
import { products } from "@/data/products";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const industryIcons: Record<string, React.ElementType> = {
  automotive: Factory,
  railways: Train,
  aerospace: Plane,
  mining: Pickaxe,
  "oil-gas": Droplets,
  engineering: Settings,
  pharma: Pill,
  radiation: Radiation
};

export function Home() {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const [selectedReq, setSelectedReq] = useState<string | null>(null);

  const activeIndustryData = industries.find(i => i.id === selectedIndustry);

  const requirements = [
    "High Temperature", "Oil & Fuel Resistant", "FDA Grade", "Fire Retardant", 
    "Anti-Static", "Low Temperature", "Ozone & UV Resistant", "Potable Water Safe", 
    "Chemical Resistance", "Electrical Insulation"
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[560px] bg-gradient-to-br from-bri-dark to-bri-primary overflow-hidden flex items-center pt-8 pb-16 lg:py-0">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 text-white"
          >
            <h1 className="text-[40px] md:text-[58px] font-bold font-sans leading-[1.1]">
              The Right Rubber for Your Application. Fast.
            </h1>
            <p className="text-lg md:text-xl font-sans text-gray-200 max-w-xl">
              Your technical partner for precision-engineered rubber solutions across 8 industries
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <Button 
                className="bg-bri-teal hover:bg-[#00998d] text-white rounded-full font-semibold px-8 h-12"
                onClick={() => document.getElementById("find-my-rubber")?.scrollIntoView({ behavior: "smooth" })}
                data-testid="hero-find-rubber"
              >
                Find My Rubber
              </Button>
              <Link href="/contact">
                <Button variant="outline" className="text-white border-white hover:bg-white/10 rounded-full font-semibold px-8 h-12" data-testid="hero-request-quote">
                  Request Quote
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-6 text-sm font-medium text-gray-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-bri-teal" />
                <span>ISO Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-bri-teal" />
                <span>30+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-bri-teal" />
                <span>Global Standards</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
              <img 
                src="/hero-rubber.png" 
                alt="Industrial rubber sheets" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 flex flex-col gap-1 border border-gray-100"
            >
              <span className="font-bold text-bri-primary text-sm uppercase tracking-wider">30+ Years of Excellence</span>
              <span className="text-xs text-gray-600 font-medium">ISO 9001 · NABL Accredited</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Marquee Trust Bar */}
      <div className="bg-bri-primary h-12 w-full overflow-hidden flex items-center border-y border-[#146bA3]">
        <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite] text-white/90 text-sm font-semibold tracking-wide font-sans">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center">
              <span className="mx-4">·</span> ISO 9001:2015 Certified
              <span className="mx-4">·</span> NABL Accredited In-House Lab
              <span className="mx-4">·</span> BARC Collaboration
              <span className="mx-4">·</span> 30+ Years Manufacturing
              <span className="mx-4">·</span> Plants in Sanand & Bhavnagar
              <span className="mx-4">·</span> 8 Industry Divisions
              <span className="mx-4">·</span> 40+ Rubber Grades
              <span className="mx-4">·</span> FDA
              <span className="mx-4">·</span> WRAS
              <span className="mx-4">·</span> IS 15652
              <span className="mx-4">·</span> ASTM D2000
            </div>
          ))}
        </div>
      </div>

      {/* Find My Rubber Tool */}
      <section id="find-my-rubber" className="py-20 bg-gray-50 border-b border-gray-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-[40px] font-bold text-bri-navy font-sans mb-4">Find My Rubber</h2>
            <p className="text-gray-600 max-w-2xl mx-auto font-sans">
              Answer 3 simple questions to find the perfect elastomer grade for your technical application.
            </p>
          </div>

          <div className="bg-white max-w-[860px] w-full rounded-2xl border border-gray-border shadow-lg p-6 md:p-10 flex flex-col gap-8 transition-all">
            {/* Step 1 */}
            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-lg text-bri-navy flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-bri-primary text-white text-xs">1</span>
                Select Your Industry
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {industries.map(ind => {
                  const Icon = industryIcons[ind.id] || Settings;
                  const isSelected = selectedIndustry === ind.id;
                  return (
                    <button
                      key={ind.id}
                      onClick={() => {
                        setSelectedIndustry(ind.id);
                        setSelectedApp(null);
                        setSelectedReq(null);
                      }}
                      data-testid={`find-industry-${ind.id}`}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
                        isSelected 
                          ? 'border-bri-primary bg-bri-sky text-bri-primary' 
                          : 'border-gray-border hover:border-bri-primary/30 hover:bg-gray-50 text-gray-600'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${isSelected ? 'bg-bri-primary text-white' : 'bg-gray-100 text-bri-teal'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-semibold text-center leading-tight">{ind.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            {selectedIndustry && activeIndustryData && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex flex-col gap-4 pt-6 border-t border-gray-100"
              >
                <h3 className="font-bold text-lg text-bri-navy flex items-center gap-2">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-bri-primary text-white text-xs">2</span>
                  Select Your Application
                </h3>
                <div className="flex flex-wrap gap-2">
                  {activeIndustryData.applications.map(app => (
                    <button
                      key={app}
                      onClick={() => {
                        setSelectedApp(app);
                        setSelectedReq(null);
                      }}
                      data-testid={`find-app-${app.replace(/\s+/g, '-').toLowerCase()}`}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                        selectedApp === app 
                          ? 'bg-bri-primary border-bri-primary text-white shadow-md' 
                          : 'bg-white border-gray-border text-gray-600 hover:border-bri-primary/50 hover:bg-gray-50'
                      }`}
                    >
                      {app}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3 */}
            {selectedApp && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex flex-col gap-4 pt-6 border-t border-gray-100"
              >
                <h3 className="font-bold text-lg text-bri-navy flex items-center gap-2">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-bri-primary text-white text-xs">3</span>
                  Select Key Requirement
                </h3>
                <div className="flex flex-wrap gap-2">
                  {requirements.map(req => (
                    <button
                      key={req}
                      onClick={() => setSelectedReq(req)}
                      data-testid={`find-req-${req.replace(/\s+/g, '-').toLowerCase()}`}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                        selectedReq === req 
                          ? 'bg-bri-primary border-bri-primary text-white shadow-md' 
                          : 'bg-white border-gray-border text-gray-600 hover:border-bri-primary/50 hover:bg-gray-50'
                      }`}
                    >
                      {req}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Results */}
            {selectedReq && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-bri-sky p-6 rounded-xl border border-bri-primary/20 flex flex-col gap-4 mt-2"
              >
                <h4 className="font-bold text-bri-navy flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-bri-primary" />
                  Recommended Grades Found
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeIndustryData?.products.slice(0, 2).map((prod, i) => (
                    <div key={i} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                      <h5 className="font-bold text-bri-navy mb-3">{prod.name}</h5>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{prod.tempRange}</span>
                        {prod.compliance[0] && (
                          <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{prod.compliance[0]}</span>
                        )}
                        <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{selectedReq}</span>
                      </div>
                      <Link href={`/contact?product=${encodeURIComponent(prod.name)}`} className="text-sm font-semibold text-bri-primary hover:text-bri-primary-dark flex items-center gap-1">
                        Request Quote <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Browse by Industry */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-[40px] font-bold text-bri-navy font-sans mb-4">Browse by Industry</h2>
            <p className="text-gray-600 font-sans max-w-2xl">
              Specialized compounding and manufacturing tailored to the exact specifications of 8 critical sectors.
            </p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {industries.map(ind => {
              const Icon = industryIcons[ind.id] || Settings;
              return (
                <motion.div key={ind.id} variants={item} className="group h-full">
                  <Link href={`/industries/${ind.slug}`}>
                    <div className="bg-white border border-gray-border rounded-xl p-6 h-full flex flex-col hover:shadow-xl hover:border-bri-primary/50 transition-all cursor-pointer relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-bri-primary transform -translate-y-full group-hover:translate-y-0 transition-transform" />
                      <div className="w-12 h-12 rounded-full bg-bri-teal-light text-bri-teal flex items-center justify-center mb-6">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-xl text-bri-navy mb-2 group-hover:text-bri-primary transition-colors">{ind.name}</h3>
                      <p className="text-sm text-gray-500 mb-6">{ind.products.length}+ specialized grades</p>
                      
                      <div className="mt-auto flex items-center gap-2 text-sm font-semibold text-bri-primary">
                        Explore Solutions <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Featured Solutions */}
      <section className="py-20 bg-gray-50 border-y border-gray-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-[40px] font-bold text-bri-navy font-sans mb-4">Featured Solutions</h2>
            <p className="text-gray-600 font-sans max-w-2xl">
              Our most requested high-performance elastomer grades, engineered for extreme conditions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {products.map(prod => (
              <div key={prod.id} className="bg-white rounded-xl border border-gray-border p-6 md:p-8 flex flex-col md:flex-row gap-8 hover:shadow-lg transition-shadow">
                <div className="flex-1 flex flex-col">
                  <h3 className="font-bold text-[22px] text-bri-navy mb-6">{prod.name}</h3>
                  <div className="grid grid-cols-2 gap-4 mb-8 flex-1">
                    <div>
                      <span className="block text-xs text-gray-500 uppercase tracking-wider mb-1">Temp Range</span>
                      <span className="font-medium text-sm text-bri-navy">{prod.tempRange}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-gray-500 uppercase tracking-wider mb-1">Thickness</span>
                      <span className="font-medium text-sm text-bri-navy">{prod.thickness}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="block text-xs text-gray-500 uppercase tracking-wider mb-1">Key Resistance</span>
                      <span className="font-medium text-sm text-bri-navy">{prod.resistance}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="block text-xs text-gray-500 uppercase tracking-wider mb-1">Industries</span>
                      <span className="font-medium text-sm text-bri-navy">{prod.industriesServed}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Link href={`/contact?product=${encodeURIComponent(prod.name)}`}>
                      <Button className="bg-bri-primary hover:bg-bri-primary-dark text-white" data-testid={`featured-quote-${prod.id}`}>
                        Get Quote
                      </Button>
                    </Link>
                    <Link href="/technical-resources">
                      <Button variant="outline" className="border-gray-border text-bri-navy hover:bg-gray-50" data-testid={`featured-details-${prod.id}`}>
                        View Specs
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Engineers Trust Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl md:text-[40px] font-bold text-bri-navy font-sans mb-12 text-center">Why Engineers Trust Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-bri-sky text-bri-teal flex items-center justify-center mb-6">
                <FlaskConical className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl text-bri-navy mb-3">Research & Innovation</h3>
              <p className="text-gray-600 text-sm">In-house laboratory for custom compounding and rapid prototyping of new polymer blends.</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-bri-sky text-bri-teal flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl text-bri-navy mb-3">Quality & Integrity</h3>
              <p className="text-gray-600 text-sm">NABL-accredited testing ensuring 100% compliance with ASTM, DIN, and ISO standards.</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-bri-sky text-bri-teal flex items-center justify-center mb-6">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl text-bri-navy mb-3">Customer First</h3>
              <p className="text-gray-600 text-sm">Dedicated account managers for OEMs ensuring transparent communication and reliable delivery.</p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-bri-sky text-bri-teal flex items-center justify-center mb-6">
                <HeadphonesIcon className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl text-bri-navy mb-3">Technical Support</h3>
              <p className="text-gray-600 text-sm">Direct access to our polymer engineers for material selection and design assistance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-12 bg-bri-navy">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-700">
            <div className="flex flex-col items-center justify-center py-4 md:py-0">
              <span className="text-[48px] md:text-[56px] font-bold text-white font-sans leading-none mb-2">30+</span>
              <span className="text-bri-primary-light font-medium uppercase tracking-wider text-sm">Years Experience</span>
            </div>
            <div className="flex flex-col items-center justify-center py-4 md:py-0">
              <span className="text-[48px] md:text-[56px] font-bold text-white font-sans leading-none mb-2">8</span>
              <span className="text-bri-primary-light font-medium uppercase tracking-wider text-sm">Industry Divisions</span>
            </div>
            <div className="flex flex-col items-center justify-center py-4 md:py-0">
              <span className="text-[48px] md:text-[56px] font-bold text-white font-sans leading-none mb-2">24h</span>
              <span className="text-bri-primary-light font-medium uppercase tracking-wider text-sm">Quote Response</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-bri-sky">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-bri-navy mb-4">Can't Find What You Need?</h2>
          <p className="text-lg text-gray-700 mb-8">
            We offer custom compounding to meet exact specifications. Contact our engineering team to discuss your specialized application.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/contact">
              <Button className="bg-bri-primary hover:bg-bri-primary-dark text-white px-8 h-12 text-base rounded-full" data-testid="cta-request-quote">
                Request Custom Quote
              </Button>
            </Link>
            <Button variant="outline" className="border-bri-primary text-bri-primary hover:bg-bri-primary/10 px-8 h-12 text-base rounded-full bg-transparent" data-testid="cta-call">
              <Phone className="w-4 h-4 mr-2" />
              Call: +91 278 2445049
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
