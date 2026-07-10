import { useRef, useState, type MouseEvent } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FlaskConical, ShieldCheck, HeadphonesIcon, CheckCircle2, MapPin, Mail, Phone, Quote } from "lucide-react";

const milestones = [
  { year: "1994", title: "Company Founded", description: "Incorporated Boron Rubbers India in Bhavnagar, Gujarat, producing general-purpose rubber sheets and rolls." },
  { year: "1998–2000", title: "First Exports", description: "Began exports to the Middle East and Southeast Asia." },
  { year: "2003", title: "In-House R&D Lab", description: "Set up an independent R&D and testing laboratory — a rarity for an SME at the time." },
  { year: "2005", title: "First Boron-Loaded Shielding Sheet", description: "Launched India's first indigenously-developed boron-loaded rubber sheet for thermal-neutron shielding in research reactors." },
  { year: "2010", title: "Radiation Shielding Division", description: "Established a dedicated division; range expanded to gamma-ray and X-ray protection curtains, panels and flexible tiles." },
  { year: "2014", title: "Approved Nuclear & Defense Vendor", description: "Approved as a vendor to domestic nuclear-power utilities and several DRDO-funded laboratories." },
  { year: "2018", title: "Next Generation Leadership", description: "Transitioned day-to-day operations to Mr. Parth Doshi, ensuring continuity of the family legacy." },
  { year: "2020", title: "Automation & ISO 9001:2015", description: "Commissioned an automated mixing & calendaring line; lab upgraded with advanced rheometry and ISO 9001:2015 processes." },
  { year: "2021", title: "A Lasting Legacy", description: "Mr. D.A. Doshi passed away on 26 May 2021, leaving behind a 30-year legacy of innovation and integrity." },
];

function TiltCard({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`perspective(1000px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) scale3d(1.02,1.02,1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ ...style, transform, transition: "transform 0.15s ease-out", transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

const values = [
  {
    icon: FlaskConical,
    title: "Research & Innovation",
    description: "Advanced R&D drives every compound we manufacture, backed by our in-house testing lab and collaborative work with BARC.",
  },
  {
    icon: ShieldCheck,
    title: "Quality & Integrity",
    description: "ISO 9001:2015 certified across all manufacturing operations, with NABL-accredited testing on every batch.",
  },
  {
    icon: HeadphonesIcon,
    title: "Customer Satisfaction",
    description: "Dedicated technical support from specification through to delivery, for OEMs and government projects alike.",
  },
];

const certifications = [
  "ISO 9001:2015",
  "NABL Accredited Lab",
  "IS 15652",
  "FDA 21 CFR",
  "ASTM D2000",
  "BARC Collaboration",
];

const facilities = [
  {
    name: "Head Office — Bhavnagar (Unit-I)",
    address: "Plot No. 52, Opp. Post Office, GIDC Chitra, Bhavnagar 364004, Gujarat, India",
    points: ["Original manufacturing base since 1994", "In-house NABL-accredited testing lab", "Core rubber sheet & compound production"],
    image: "/images/facility-bhavnagar.png",
  },
  {
    name: "Sanand Unit-II",
    address: "E-36, Road 31/A, BOL GIDC Estate, Sanand – II, Ahmedabad – 382170, Gujarat, India",
    points: ["Expanded capacity for large-scale orders", "Specialized grades for automotive & engineering", "Modern quality control infrastructure"],
    image: "/images/facility-sanand.png",
  },
];

export function About() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative w-full py-24 px-4 md:px-8" style={{ background: '#07090f' }}>
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{ background: 'rgba(26,127,193,0.12)', color: '#2A95D8', border: '1px solid rgba(26,127,193,0.25)' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#2A95D8' }} />
            NABL ACCREDITED · BARC COLLABORATION · ISO 9001:2015
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            30+ Years of Precision Rubber Manufacturing
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Since 1994, Boron Rubbers India has engineered specialized elastomers for the country's most demanding industries — from railways and aerospace to nuclear shielding.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="w-full py-20 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="flex flex-col gap-4 text-gray-600 leading-relaxed">
              <p>
                Boron Rubbers India was established over 30 years ago in Bhavnagar, Gujarat, with a singular focus — to manufacture rubber materials that meet the performance requirements of India's most demanding industries, from railways and defense to nuclear applications.
              </p>
              <p>
                Our long-standing collaboration with the Bhabha Atomic Research Centre (BARC) shaped our expertise in radiation-shielding compounds, while our NABL-accredited in-house laboratory ensures every batch is tested to international standards before it leaves our facility.
              </p>
              <p>
                As demand grew, we expanded beyond our original Bhavnagar plant to a second manufacturing unit in Sanand, Ahmedabad — increasing capacity while maintaining the same rigorous quality control that has made us a trusted technical partner for OEMs, government projects, and global exporters.
              </p>
            </div>
          </div>
          <TiltCard className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-[4/3] relative">
            <img src="/images/facility-bhavnagar.png" alt="Bhavnagar GIDC Manufacturing Facility" className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 right-0 px-4 py-3 text-white text-sm font-medium"
              style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.75), transparent)' }}>
              Bhavnagar GIDC Manufacturing Facility
            </div>
          </TiltCard>
        </div>
      </section>

      {/* Founder Tribute */}
      <section className="w-full py-20 px-4 md:px-8" style={{ background: 'linear-gradient(180deg, #07090f 0%, #0d1420 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <TiltCard className="rounded-3xl p-10 md:p-14 relative overflow-hidden"
            style={{ background: 'linear-gradient(145deg, #111826, #0a0e16)', border: '1px solid rgba(26,127,193,0.25)', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}>
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl" style={{ background: 'rgba(26,127,193,0.25)' }} />
            <Quote className="w-10 h-10 mb-6" style={{ color: '#2A95D8' }} />
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">A Visionary Who Turned Rubber into a Shield for Us</h2>
            <p className="text-sm uppercase tracking-widest mb-6" style={{ color: '#2A95D8' }}>In Loving Memory of Mr. D.A. Doshi — Founding Father</p>
            <div className="flex flex-col gap-4 text-sm md:text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
              <p>
                With quiet confidence and an engineer's curiosity, the late Mr. Deepak Arunbhai (D.A.) Doshi transformed a modest rubber-sheeting unit he founded in 1994 into India's first dedicated manufacturer of boron-loaded rubber and composite shielding solutions for neutron and gamma radiation.
              </p>
              <p>
                His journey was driven by a simple conviction: "If science can unlock the atom, Indian industry can learn to protect people from it." Those who worked with him remember his trademark striped shirt, a permanent smile, and the pocket notebook where he sketched ideas for everything from safer X-ray curtains to flexible neutron barricades.
              </p>
              <p>
                Today, Boron Rubbers India is steered by the next generation, but every innovation that rolls out of its Bhavnagar and Ahmedabad plants still bears the stamp of his mantra: "Quality is a promise to the future."
              </p>
            </div>
            <blockquote className="mt-8 pl-5 border-l-2 italic text-base md:text-lg font-medium text-white" style={{ borderColor: '#1A7FC1' }}>
              "Innovation ends the moment we stop asking, can it shield better?"
              <span className="block mt-2 text-sm not-italic" style={{ color: 'rgba(255,255,255,0.5)' }}>— D.A. Doshi</span>
            </blockquote>
          </TiltCard>
        </div>
      </section>

      {/* Timeline */}
      <section className="w-full py-20 px-4 md:px-8 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Our Journey</h2>
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-16">
            Three decades of milestones — from a single rubber-sheeting unit to India's first dedicated manufacturer of radiation-shielding rubber composites.
          </p>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
              style={{ background: 'linear-gradient(180deg, rgba(26,127,193,0), rgba(26,127,193,0.4), rgba(26,127,193,0))' }} />
            <div className="flex flex-col gap-10 md:gap-6">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
                  className={`relative md:grid md:grid-cols-2 md:gap-10 items-center ${i % 2 === 0 ? '' : ''}`}
                >
                  <div className="hidden md:block absolute left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full z-10"
                    style={{ background: '#1A7FC1', boxShadow: '0 0 0 4px rgba(26,127,193,0.2)' }} />
                  {i % 2 === 0 ? (
                    <>
                      <TiltCard className="rounded-2xl p-6 md:ml-0 md:mr-auto md:text-right bg-gray-50 border border-gray-200 shadow-sm md:col-start-1">
                        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3" style={{ background: '#E8F4FD', color: '#1A7FC1' }}>{m.year}</span>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{m.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{m.description}</p>
                      </TiltCard>
                      <div className="hidden md:block" />
                    </>
                  ) : (
                    <>
                      <div className="hidden md:block" />
                      <TiltCard className="rounded-2xl p-6 bg-gray-50 border border-gray-200 shadow-sm md:col-start-2">
                        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3" style={{ background: '#E8F4FD', color: '#1A7FC1' }}>{m.year}</span>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{m.title}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{m.description}</p>
                      </TiltCard>
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
          <p className="text-center text-gray-400 text-sm italic mt-16 max-w-xl mx-auto">
            "May his legacy inspire many more such questions, and the answers that follow."
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="w-full py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">What Drives Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <TiltCard key={v.title} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: '#E8F4FD' }}>
                  <v.icon className="w-6 h-6" style={{ color: '#1A7FC1' }} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.description}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="w-full py-20 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Facilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {facilities.map((f) => (
              <TiltCard key={f.name} className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={f.image} alt={f.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-8 flex flex-col gap-4">
                  <h3 className="text-xl font-bold text-gray-900">{f.name}</h3>
                  <div className="flex items-start gap-2 text-sm text-gray-500">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#1A7FC1' }} />
                    <span>{f.address}</span>
                  </div>
                  <ul className="flex flex-col gap-2 mt-2">
                    {f.points.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#1A7FC1' }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="w-full py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Certifications & Standards</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {certifications.map((c) => (
              <div key={c} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm text-center font-semibold text-gray-800 text-sm">
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-20 px-4 md:px-8" style={{ background: '#07090f' }}>
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl font-bold text-white">Request a Quote or Technical Consultation</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)' }}>
            Talk to our engineering team about your rubber material requirements.
          </p>
          <div className="flex flex-col md:flex-row items-center gap-4 mt-2">
            <Link href="/contact">
              <Button className="rounded-full font-semibold px-6 text-white" style={{ background: '#1A7FC1' }}>
                Request Quote
              </Button>
            </Link>
            <a href="mailto:sales@boronrubbersindia.com" className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <Mail className="w-4 h-4" /> sales@boronrubbersindia.com
            </a>
            <a href="tel:+912782445049" className="flex items-center gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <Phone className="w-4 h-4" /> +91 278 2445049
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
