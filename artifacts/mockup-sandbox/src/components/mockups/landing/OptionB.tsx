export function OptionB() {
  const industries = ["Automotive", "Railways", "Aerospace", "Mining", "Oil & Gas", "Pharma", "Chemical", "Industrial"];

  return (
    <div className="min-h-screen w-full bg-white overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* Nav */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#1A7FC1" }}>
            <span className="text-white font-black text-sm">B</span>
          </div>
          <span className="font-bold text-gray-900 text-lg tracking-tight">Boron Rubbers India</span>
        </div>
        <div className="flex items-center gap-8 text-sm font-medium text-gray-500">
          <span className="hover:text-gray-900 cursor-pointer transition-colors">Products</span>
          <span className="hover:text-gray-900 cursor-pointer transition-colors">Industries</span>
          <span className="hover:text-gray-900 cursor-pointer transition-colors">Resources</span>
          <span className="hover:text-gray-900 cursor-pointer transition-colors">About</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-full text-sm font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50">
            View Products
          </button>
          <button className="px-5 py-2.5 rounded-full text-sm font-semibold text-white" style={{ background: "#1A7FC1" }}>
            Get Quote
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-10 pt-20 pb-16">

        {/* Top badge row */}
        <div className="flex items-center gap-4 mb-10">
          {["ISO 9001:2015", "NABL Accredited", "BARC Collaboration"].map(b => (
            <div key={b} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 border border-gray-200">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#1A7FC1" }} />
              <span className="text-xs font-semibold text-gray-600">{b}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-20 items-center">
          {/* Left text */}
          <div>
            <h1 className="font-black leading-tight text-gray-900 mb-6" style={{ fontSize: 52, letterSpacing: "-0.02em" }}>
              Precision Rubber,<br />
              <span style={{ color: "#1A7FC1" }}>Engineered for</span><br />
              Critical Industries.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-lg">
              40+ elastomer grades, factory-direct from India's leading manufacturer. Trusted by OEMs, government projects, and global exporters since 1993.
            </p>

            <div className="flex gap-4 mb-12">
              <button className="px-7 py-3.5 rounded-xl font-bold text-white text-sm" style={{ background: "#1A7FC1" }}>
                Find My Rubber
              </button>
              <button className="px-7 py-3.5 rounded-xl font-semibold text-gray-700 text-sm bg-gray-100 hover:bg-gray-200">
                Download Catalogue
              </button>
            </div>

            {/* Key numbers */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100">
              {[
                { value: "40+", label: "Rubber Grades", sub: "All major elastomers" },
                { value: "30+", label: "Years Experience", sub: "Est. 1993" },
                { value: "11", label: "Industry Divisions", sub: "Specialized solutions" },
              ].map(s => (
                <div key={s.label}>
                  <div className="text-3xl font-black mb-1" style={{ color: "#1A7FC1" }}>{s.value}</div>
                  <div className="text-sm font-bold text-gray-900 mb-0.5">{s.label}</div>
                  <div className="text-xs text-gray-400">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — industry grid */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-5">Industries Served</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {industries.map(ind => (
                <div key={ind} className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:border-blue-200 hover:bg-blue-50 cursor-pointer transition-all group">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "#EBF5FB", color: "#1A7FC1" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M2 22h20M6 18V8m4 10V4m4 14V10m4 8v-6" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-700">{ind}</span>
                </div>
              ))}
            </div>

            {/* CTA card */}
            <div className="rounded-xl p-5 flex items-center justify-between" style={{ background: "#EBF5FB", border: "1px solid rgba(26,127,193,0.15)" }}>
              <div>
                <div className="text-sm font-bold text-gray-900 mb-0.5">Not sure which grade?</div>
                <div className="text-xs text-gray-500">Our smart selector narrows it down in 3 steps</div>
              </div>
              <button className="px-5 py-2.5 rounded-xl text-sm font-bold text-white flex-shrink-0" style={{ background: "#1A7FC1" }}>
                Grade Finder →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="border-t border-gray-100 bg-gray-50 px-10 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Compliance & Standards</span>
          <div className="flex items-center gap-8">
            {["ASTM D2000", "ISO 9001:2015", "FDA 21 CFR", "WRAS BS 6920", "IS 15652", "EN 45545"].map(std => (
              <span key={std} className="text-xs font-bold text-gray-500">{std}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
