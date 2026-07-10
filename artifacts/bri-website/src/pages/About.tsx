import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { FlaskConical, ShieldCheck, HeadphonesIcon, CheckCircle2, MapPin, Mail, Phone } from "lucide-react";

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
  },
  {
    name: "Sanand Unit-II",
    address: "E-36, Road 31/A, BOL GIDC Estate, Sanand – II, Ahmedabad – 382170, Gujarat, India",
    points: ["Expanded capacity for large-scale orders", "Specialized grades for automotive & engineering", "Modern quality control infrastructure"],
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
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm aspect-[4/3] flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #0d1420, #1A7FC1)' }}>
            <span className="text-white/70 text-sm font-medium">Bhavnagar GIDC Manufacturing Facility</span>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="w-full py-20 px-4 md:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">What Drives Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: '#E8F4FD' }}>
                  <v.icon className="w-6 h-6" style={{ color: '#1A7FC1' }} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.description}</p>
              </div>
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
              <div key={f.name} className="p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col gap-4">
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
