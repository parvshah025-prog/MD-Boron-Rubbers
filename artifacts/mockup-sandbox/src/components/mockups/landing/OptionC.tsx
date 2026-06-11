export function OptionC() {
  return (
    <div className="min-h-screen w-full overflow-hidden" style={{ background: "#0D1B2A", fontFamily: "'Inter', sans-serif" }}>

      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-5" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded flex items-center justify-center" style={{ background: "#C8960C" }}>
            <span className="text-white font-black text-base">B</span>
          </div>
          <div>
            <div className="font-black text-white text-base tracking-tight leading-tight">Boron Rubbers India</div>
            <div className="text-[10px] font-medium tracking-widest uppercase" style={{ color: "rgba(200,150,12,0.8)" }}>Est. 1993 · Sanand & Bhavnagar</div>
          </div>
        </div>
        <div className="flex items-center gap-8 text-sm font-medium" style={{ color: "rgba(255,255,255,0.55)" }}>
          <span className="hover:text-white cursor-pointer">Products</span>
          <span className="hover:text-white cursor-pointer">Industries</span>
          <span className="hover:text-white cursor-pointer">Technical</span>
          <span className="hover:text-white cursor-pointer">Contact</span>
        </div>
        <button className="px-6 py-2.5 rounded text-sm font-bold" style={{ background: "#C8960C", color: "#0D1B2A" }}>
          Request Quote
        </button>
      </nav>

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-10 pt-16 pb-12">
        <div className="grid grid-cols-2 gap-16 items-center min-h-[calc(100vh-200px)]">

          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px flex-1 max-w-16" style={{ background: "#C8960C" }} />
              <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: "#C8960C" }}>30+ Years of Trust</span>
            </div>

            <h1 className="font-black leading-[1.05] text-white mb-6" style={{ fontSize: 54, letterSpacing: "-0.02em" }}>
              India's Most<br />
              Trusted Rubber<br />
              <span style={{ color: "#C8960C" }}>Manufacturer.</span>
            </h1>

            <p className="text-lg leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.58)" }}>
              NABL-accredited, BARC-collaborated, ISO 9001:2015 certified. Precision elastomers for 11 critical industries — aerospace, nuclear, pharma, oil & gas and more. Factory-direct from Gujarat.
            </p>

            <div className="flex gap-4 mb-12">
              <button className="px-8 py-4 rounded font-bold text-sm" style={{ background: "#C8960C", color: "#0D1B2A" }}>
                Explore Products
              </button>
              <button className="px-8 py-4 rounded font-semibold text-sm" style={{ border: "1px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.8)" }}>
                Technical Resources
              </button>
            </div>

            {/* Certifications */}
            <div>
              <div className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.3)" }}>Certifications & Accreditations</div>
              <div className="flex flex-wrap gap-3">
                {["NABL Accredited Lab", "ISO 9001:2015", "BARC Collaboration", "FDA 21 CFR", "WRAS BS 6920", "IS 15652"].map(cert => (
                  <div key={cert} className="flex items-center gap-2 px-3 py-2 rounded"
                    style={{ background: "rgba(200,150,12,0.08)", border: "1px solid rgba(200,150,12,0.2)" }}>
                    <div className="w-1 h-1 rounded-full" style={{ background: "#C8960C" }} />
                    <span className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.7)" }}>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4">
            {/* Heritage card */}
            <div className="rounded-xl p-6" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <div className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: "#C8960C" }}>Why Choose BRI</div>
              <div className="space-y-4">
                {[
                  { icon: "🏭", title: "Factory-Direct Pricing", desc: "No middlemen. Competitive rates on all 40+ grades." },
                  { icon: "🔬", title: "NABL-Accredited Lab", desc: "Every batch tested in-house. Certificates on request." },
                  { icon: "⚛️", title: "BARC Collaboration", desc: "Nuclear-grade Boron sheets for radiation shielding." },
                  { icon: "🌍", title: "Global Supply", desc: "Pan-India delivery + export-ready documentation." },
                ].map(f => (
                  <div key={f.title} className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-lg"
                      style={{ background: "rgba(200,150,12,0.12)", border: "1px solid rgba(200,150,12,0.2)" }}>
                      {f.icon}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white mb-0.5">{f.title}</div>
                      <div className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "40+", label: "Grades" },
                { value: "11", label: "Industries" },
                { value: "30+", label: "Years" },
              ].map(s => (
                <div key={s.label} className="rounded-xl p-5 text-center"
                  style={{ background: "rgba(200,150,12,0.06)", border: "1px solid rgba(200,150,12,0.15)" }}>
                  <div className="text-3xl font-black mb-1" style={{ color: "#C8960C" }}>{s.value}</div>
                  <div className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.5)" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* CTA strip */}
            <div className="rounded-xl p-4 flex items-center justify-between"
              style={{ background: "rgba(200,150,12,0.1)", border: "1px solid rgba(200,150,12,0.25)" }}>
              <div>
                <div className="text-sm font-bold text-white">Need help choosing a grade?</div>
                <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.45)" }}>3-step smart selector</div>
              </div>
              <button className="px-5 py-2.5 rounded text-sm font-bold flex-shrink-0" style={{ background: "#C8960C", color: "#0D1B2A" }}>
                Grade Finder
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
