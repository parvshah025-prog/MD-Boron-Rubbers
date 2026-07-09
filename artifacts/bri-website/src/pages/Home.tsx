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
  ExternalLink,
  Factory,
  Train,
  Plane,
  Pickaxe,
  Droplets,
  Settings,
  Pill,
  HardHat,
  Beaker,
  Wrench,
} from "lucide-react";
import { industries, findMyRubberIndustries } from "@/data/industries";
import { allProducts as products } from "@/data/products";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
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
  radiation: ShieldCheck,
  chemical: Beaker,
  industrial: Wrench,
  construction: HardHat,
  compounds: Beaker,
};

export function Home() {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const [selectedReq, setSelectedReq] = useState<string | null>(null);

  const activeIndustryData = findMyRubberIndustries.find(i => i.id === selectedIndustry);

  const requirements = [
    "High Temperature", "Oil & Fuel Resistant", "FDA Grade", "Fire Retardant",
    "Anti-Static", "Low Temperature", "Ozone & UV Resistant", "Potable Water Safe",
    "Chemical Resistance", "Electrical Insulation"
  ];

  return (
    <div className="flex flex-col w-full">

      {/* ══════════════ HERO ══════════════ */}
      <section className="relative w-full overflow-hidden flex flex-col items-center" style={{ background: '#07090f', minHeight: '780px' }}>
        {/* Blue radial glow — top center */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <div style={{
            position: 'absolute', top: '-10%', left: '50%', transform: 'translateX(-50%)',
            width: '900px', height: '600px',
            background: 'radial-gradient(ellipse at 50% 30%, rgba(26,127,193,0.55) 0%, rgba(26,127,193,0.18) 45%, transparent 70%)',
            filter: 'blur(2px)',
          }} />
          {/* Secondary blue accent — bottom right */}
          <div style={{
            position: 'absolute', bottom: '10%', right: '5%',
            width: '350px', height: '260px',
            background: 'radial-gradient(ellipse at 60% 60%, rgba(26,127,193,0.12) 0%, transparent 70%)',
          }} />
          {/* Grid overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }} />
        </div>

        {/* Hero text */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 pt-24 pb-12 max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-semibold tracking-wider uppercase"
            style={{ borderColor: 'rgba(26,127,193,0.5)', background: 'rgba(26,127,193,0.12)', color: '#2A95D8' }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#1A7FC1', display: 'inline-block' }} />
            NABL Accredited · BARC Collaboration · ISO 9001:2015
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="font-bold leading-[1.05] text-white mb-6"
            style={{ fontSize: 'clamp(38px, 6vw, 66px)', letterSpacing: '-0.02em' }}
          >
            The Right Rubber for<br />
            <span style={{ color: '#1A7FC1' }}>Your Application.</span> Fast.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg font-sans mb-10 max-w-2xl"
            style={{ color: 'rgba(255,255,255,0.65)' }}
          >
            Precision-engineered elastomers for 11 critical industries — automotive, aerospace, pharma, oil & gas, railways, mining, and nuclear shielding. Manufactured in India, supplied globally.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <Button
              className="rounded-full font-semibold px-8 h-12 text-white text-base shadow-lg"
              style={{ background: '#1A7FC1' }}
              onClick={() => document.getElementById("find-my-rubber")?.scrollIntoView({ behavior: "smooth" })}
              data-testid="hero-find-rubber"
            >
              Find My Rubber
            </Button>
            <Link href="/contact">
              <Button
                variant="outline"
                className="rounded-full font-semibold px-8 h-12 text-base"
                style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white', background: 'rgba(255,255,255,0.07)' }}
                data-testid="hero-request-quote"
              >
                Request Quote
              </Button>
            </Link>
          </motion.div>

          {/* Trust row */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-6 text-sm font-medium"
            style={{ color: 'rgba(255,255,255,0.5)' }}
          >
            {['ISO Certified', '30+ Years Experience', 'Global Standards', '40+ Rubber Grades'].map(t => (
              <div key={t} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" style={{ color: '#1A7FC1' }} />
                <span>{t}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Product visual — browser chrome frame */}
        <motion.div
          initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl mx-auto px-4 pb-0"
        >
          <div className="relative rounded-t-2xl overflow-hidden"
            style={{
              border: '1px solid rgba(255,255,255,0.1)', borderBottom: 'none',
              background: 'rgba(255,255,255,0.03)',
              boxShadow: '0 -20px 80px rgba(26,127,193,0.2), 0 0 0 1px rgba(26,127,193,0.1)',
            }}
          >
            {/* Browser chrome bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)' }}>
              <div className="flex gap-1.5">
                {[0, 1, 2].map(i => <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,255,255,0.15)' }} />)}
              </div>
              <div className="flex-1 mx-4 h-5 rounded-md flex items-center px-3" style={{ background: 'rgba(255,255,255,0.06)', maxWidth: 320 }}>
                <span className="text-[10px]" style={{ color: 'rgba(255,255,255,0.3)' }}>boronrubbersindia.com</span>
              </div>
            </div>
            {/* Product image */}
            <div className="relative" style={{ maxHeight: 340, overflow: 'hidden' }}>
              <img src="/hero-rubber.png" alt="Industrial rubber sheets and rolls" className="w-full object-cover object-top" style={{ display: 'block' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '60%', background: 'linear-gradient(to bottom, transparent, #07090f)' }} />
              <div className="absolute bottom-8 left-6 right-6 flex gap-3 flex-wrap">
                {[
                  { label: 'Temp Range', value: '−60°C to +230°C' },
                  { label: 'Grades Available', value: '40+ Rubber Grades' },
                  { label: 'Certification', value: 'NABL · ISO 9001' },
                ].map(s => (
                  <div key={s.label} className="rounded-lg px-4 py-2.5 flex flex-col gap-0.5"
                    style={{ background: 'rgba(7,9,15,0.85)', border: '1px solid rgba(26,127,193,0.3)', backdropFilter: 'blur(8px)' }}>
                    <span className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: '#1A7FC1' }}>{s.label}</span>
                    <span className="text-sm font-semibold text-white">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══════════════ MARQUEE ══════════════ */}
      <div className="h-12 w-full overflow-hidden flex items-center border-y" style={{ background: '#1A7FC1', borderColor: '#146bA3' }}>
        <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite] text-white/90 text-sm font-semibold tracking-wide font-sans">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center">
              <span className="mx-4">·</span> ISO 9001:2015 Certified
              <span className="mx-4">·</span> NABL Accredited In-House Lab
              <span className="mx-4">·</span> BARC Collaboration
              <span className="mx-4">·</span> 30+ Years Manufacturing
              <span className="mx-4">·</span> Sanand & Bhavnagar Plants
              <span className="mx-4">·</span> 11 Industry Divisions
              <span className="mx-4">·</span> 40+ Rubber Grades
              <span className="mx-4">·</span> FDA · WRAS · IS 15652 · ASTM D2000
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════ FIND MY RUBBER ══════════════ */}
      <section id="find-my-rubber" className="py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col items-center">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#1A7FC1' }}>Smart Grade Selector</p>
            <h2 className="text-3xl md:text-[40px] font-bold text-gray-900 font-sans mb-4">Find My Rubber</h2>
            <p className="text-gray-600 max-w-2xl mx-auto font-sans">
              Answer 3 simple questions to find the right elastomer grade for your application.
            </p>
          </div>

          <div className="bg-white max-w-[860px] w-full rounded-2xl border border-gray-200 shadow-lg p-6 md:p-10 flex flex-col gap-8">
            {/* Step 1 */}
            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full text-white text-xs font-bold" style={{ background: '#1A7FC1' }}>1</span>
                Select Your Industry
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {findMyRubberIndustries.map(ind => {
                  const Icon = industryIcons[ind.id] || Settings;
                  const isSelected = selectedIndustry === ind.id;
                  return (
                    <button
                      key={ind.id}
                      onClick={() => { setSelectedIndustry(ind.id); setSelectedApp(null); setSelectedReq(null); }}
                      data-testid={`find-industry-${ind.id}`}
                      className="flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all"
                      style={isSelected
                        ? { borderColor: '#1A7FC1', background: '#E8F4FD', color: '#1A7FC1' }
                        : { borderColor: '#E2E8F0', color: '#4A5568' }
                      }
                    >
                      <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3"
                        style={isSelected
                          ? { background: '#1A7FC1', color: 'white' }
                          : { background: '#F1F5F9', color: '#1A7FC1' }
                        }>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold text-center leading-tight">{ind.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            {selectedIndustry && activeIndustryData && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="flex flex-col gap-4 pt-6 border-t border-gray-100">
                <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full text-white text-xs font-bold" style={{ background: '#1A7FC1' }}>2</span>
                  Select Your Application
                </h3>
                <div className="flex flex-wrap gap-2">
                  {activeIndustryData.applications.map(app => (
                    <button
                      key={app}
                      onClick={() => { setSelectedApp(app); setSelectedReq(null); }}
                      data-testid={`find-app-${app.replace(/\s+/g, '-').toLowerCase()}`}
                      className="px-4 py-2 rounded-full text-sm font-medium transition-all border"
                      style={selectedApp === app
                        ? { background: '#1A7FC1', borderColor: '#1A7FC1', color: 'white' }
                        : { background: 'white', borderColor: '#E2E8F0', color: '#4A5568' }
                      }
                    >
                      {app}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3 */}
            {selectedApp && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="flex flex-col gap-4 pt-6 border-t border-gray-100">
                <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full text-white text-xs font-bold" style={{ background: '#1A7FC1' }}>3</span>
                  Select Key Requirement
                </h3>
                <div className="flex flex-wrap gap-2">
                  {requirements.map(req => (
                    <button
                      key={req}
                      onClick={() => setSelectedReq(req)}
                      data-testid={`find-req-${req.replace(/\s+/g, '-').toLowerCase()}`}
                      className="px-4 py-2 rounded-full text-sm font-medium transition-all border"
                      style={selectedReq === req
                        ? { background: '#1A7FC1', borderColor: '#1A7FC1', color: 'white' }
                        : { background: 'white', borderColor: '#E2E8F0', color: '#4A5568' }
                      }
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
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-xl border flex flex-col gap-4 mt-2"
                style={{ background: '#E8F4FD', borderColor: 'rgba(26,127,193,0.2)' }}
              >
                <h4 className="font-bold text-gray-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" style={{ color: '#1A7FC1' }} />
                  Recommended Grades Found
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeIndustryData?.products.slice(0, 2).map((prod, i) => (
                    <div key={i} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                      <h5 className="font-bold text-gray-900 mb-3">{prod.name}</h5>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{prod.tempRange}</span>
                        {prod.compliance[0] && <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{prod.compliance[0]}</span>}
                        <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{selectedReq}</span>
                      </div>
                      <Link href={`/contact?product=${encodeURIComponent(prod.name)}`} className="text-sm font-semibold flex items-center gap-1" style={{ color: '#1A7FC1' }}>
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

      {/* ══════════════ BROWSE BY INDUSTRY ══════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#1A7FC1' }}>Sector-Specific Solutions</p>
            <h2 className="text-3xl md:text-[40px] font-bold text-gray-900 font-sans mb-4">Browse by Industry</h2>
            <p className="text-gray-600 font-sans max-w-2xl">
              Specialized compounding and manufacturing tailored to the exact specifications of 11 critical sectors.
            </p>
          </div>

          <motion.div
            variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {industries.map(ind => {
              const Icon = industryIcons[ind.id] || Settings;
              const cardContent = (
                <div className="bg-white border border-gray-200 rounded-xl p-6 h-full flex flex-col hover:shadow-xl hover:border-[#1A7FC1]/40 transition-all cursor-pointer relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-0.5 transform -translate-y-full group-hover:translate-y-0 transition-transform" style={{ background: '#1A7FC1' }} />
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: '#E8F4FD', color: '#1A7FC1' }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1.5 group-hover:text-[#1A7FC1] transition-colors">{ind.name}</h3>
                  <p className="text-sm text-gray-400 mb-5 flex-1">
                    {ind.externalUrl ? 'Visit dedicated portal →' : `${ind.products.length}+ specialized grades`}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: '#1A7FC1' }}>
                    {ind.externalUrl ? (
                      <>Visit Site <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" /></>
                    ) : (
                      <>Explore Solutions <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </div>
                </div>
              );

              return (
                <motion.div key={ind.id} variants={item} className="h-full">
                  {ind.externalUrl ? (
                    <a href={ind.externalUrl} target="_blank" rel="noopener noreferrer" className="block h-full">
                      {cardContent}
                    </a>
                  ) : (
                    <Link href={`/industries/${ind.slug}`} className="block h-full">
                      {cardContent}
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ══════════════ FEATURED PRODUCTS ══════════════ */}
      <section className="py-20 border-y border-gray-200" style={{ background: '#f8f9fb' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#1A7FC1' }}>Direct from the Manufacturer</p>
            <h2 className="text-3xl md:text-[40px] font-bold text-gray-900 font-sans mb-3">
              India's Most Affordable<br />Engineering-Grade Rubber Sheets
            </h2>
            <p className="text-gray-600 font-sans max-w-2xl">
              Factory-direct pricing, no middlemen. The same grades trusted by government projects, OEMs, and global exporters — at India's most competitive rates.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {products.map(prod => (
              <div key={prod.id} className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 flex flex-col hover:shadow-lg transition-shadow">
                <h3 className="font-bold text-xl text-gray-900 mb-6">{prod.name}</h3>
                <div className="grid grid-cols-2 gap-4 mb-8 flex-1">
                  <div>
                    <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Temp Range</span>
                    <span className="font-semibold text-sm text-gray-800">{prod.tempRange}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Thickness</span>
                    <span className="font-semibold text-sm text-gray-800">{prod.thickness}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Key Resistance</span>
                    <span className="font-semibold text-sm text-gray-800">{prod.resistance}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="block text-xs text-gray-400 uppercase tracking-wider mb-1">Industries</span>
                    <span className="font-semibold text-sm text-gray-800">{prod.industryName}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Link href={`/contact?product=${encodeURIComponent(prod.name)}`}>
                    <Button className="text-white font-semibold" style={{ background: '#1A7FC1' }} data-testid={`featured-quote-${prod.id}`}>
                      Get Quote
                    </Button>
                  </Link>
                  <Link href="/technical-resources">
                    <Button variant="outline" className="border-gray-200 text-gray-700 hover:bg-gray-50" data-testid={`featured-details-${prod.id}`}>
                      View Specs
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/products">
              <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-100 px-8 h-11 rounded-full font-semibold">
                View Full Product Catalogue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════ WHY ENGINEERS TRUST US ══════════════ */}
      <section className="py-20" style={{ background: '#0f1117' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] mb-3" style={{ color: '#1A7FC1' }}>Built on 30 Years of Precision</p>
            <h2 className="text-3xl md:text-[40px] font-bold font-sans" style={{ color: '#ffffff' }}>Why Engineers Trust Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { Icon: FlaskConical, title: 'Research & Innovation', body: 'In-house NABL laboratory for custom compounding and rapid prototyping of new polymer blends.' },
              { Icon: ShieldCheck, title: 'Quality & Integrity', body: 'NABL-accredited testing ensuring 100% compliance with ASTM, DIN, and ISO standards on every batch.' },
              { Icon: Users, title: 'Customer First', body: 'Dedicated account managers for OEMs — transparent communication and reliable delivery timelines.' },
              { Icon: HeadphonesIcon, title: 'Technical Support', body: 'Direct access to polymer engineers for material selection, datasheet review, and design guidance.' },
            ].map(({ Icon, title, body }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                className="flex flex-col p-6 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: 'rgba(26,127,193,0.15)' }}>
                  <Icon className="w-6 h-6" style={{ color: '#1A7FC1' }} />
                </div>
                <h3 className="font-bold text-lg mb-3" style={{ color: '#ffffff' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ STATS ══════════════ */}
      <section className="py-14" style={{ background: '#07090f' }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            {[
              { stat: '30+', label: 'Years Experience' },
              { stat: '11', label: 'Industry Divisions' },
              { stat: '500+', label: 'Clients Served' },
              { stat: '24hr', label: 'Quote Response' },
            ].map(s => (
              <div key={s.stat} className="flex flex-col items-center justify-center py-6 md:py-0">
                <span className="text-[52px] font-bold text-white font-sans leading-none mb-2">{s.stat}</span>
                <span className="font-medium uppercase tracking-wider text-sm" style={{ color: '#1A7FC1' }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CTA ══════════════ */}
      <section className="py-16" style={{ background: '#E8F4FD' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Can't Find What You Need?</h2>
          <p className="text-lg text-gray-600 mb-8">
            We offer custom compounding to meet exact specifications. Contact our engineering team to discuss your specialized application.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/contact">
              <Button className="text-white px-8 h-12 text-base rounded-full font-semibold" style={{ background: '#1A7FC1' }} data-testid="cta-request-quote">
                Request Custom Quote
              </Button>
            </Link>
            <a href="tel:+912782445049">
              <Button variant="outline" className="px-8 h-12 text-base rounded-full bg-transparent font-semibold" style={{ borderColor: '#1A7FC1', color: '#1A7FC1' }} data-testid="cta-call">
                <Phone className="w-4 h-4 mr-2" />
                Call: +91 278 2445049
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
